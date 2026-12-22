"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PharmacyService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("../../../../prisma/generated/prisma/client");
const uid_1 = require("../../../common/uid");
const prisma_service_1 = require("../../prisma/prisma.service");
let PharmacyService = class PharmacyService {
    constructor(db) {
        this.db = db;
    }
    countries() {
        return this.db.country.findMany({
            where: { status: client_1.Status.ACTIVE },
            orderBy: { name: "asc" },
        });
    }
    states(countryUid) {
        return this.db.state.findMany({
            where: {
                status: client_1.Status.ACTIVE,
                country: { status: client_1.Status.ACTIVE },
                ...(countryUid && { country_uid: countryUid }),
            },
            orderBy: { name: "asc" },
        });
    }
    create(data, adminUid) {
        return (0, uid_1.withUidRetry)(() => this.db.pharmacy.create({
            data: {
                uid: (0, uid_1.createUid)(),
                legal_name: this.text(data.legal_name),
                created_by: adminUid,
            },
        }));
    }
    list() {
        return this.db.pharmacy.findMany({ orderBy: { legal_name: "asc" } });
    }
    async detail(uid) {
        const item = await this.db.pharmacy.findUnique({
            where: { uid },
            include: {
                locations: {
                    include: {
                        country: true,
                        state: true,
                        service_areas: {
                            include: { state: true },
                            orderBy: { created_at: "desc" },
                        },
                    },
                    orderBy: { name: "asc" },
                },
            },
        });
        if (!item)
            throw new common_1.NotFoundException("Pharmacy not found");
        return item;
    }
    async update(uid, data, adminUid) {
        await this.getPharmacy(uid);
        this.rejectNulls(data);
        return this.db.pharmacy.update({
            where: { uid },
            data: {
                ...(data.legal_name !== undefined && {
                    legal_name: this.text(data.legal_name),
                }),
                ...(data.status !== undefined && { status: data.status }),
                updated_by: adminUid,
            },
        });
    }
    async addLocation(pharmacyUid, data, adminUid) {
        await this.getPharmacy(pharmacyUid);
        await this.checkAddress(data.country_uid, data.state_uid);
        return (0, uid_1.withUidRetry)(() => this.db.pharmacy_location.create({
            data: {
                ...data,
                name: this.text(data.name),
                city: this.text(data.city),
                address_line_1: this.text(data.address_line_1),
                postal_code: this.text(data.postal_code),
                uid: (0, uid_1.createUid)(),
                pharmacy_uid: pharmacyUid,
                created_by: adminUid,
            },
        }));
    }
    async updateLocation(pharmacyUid, locationUid, data, adminUid) {
        const location = await this.getLocation(pharmacyUid, locationUid);
        this.rejectNulls(data);
        await this.checkAddress(data.country_uid ?? location.country_uid, data.state_uid ?? location.state_uid);
        const fields = { ...data };
        for (const key of [
            "name",
            "city",
            "address_line_1",
            "postal_code",
        ]) {
            if (fields[key] !== undefined)
                fields[key] = this.text(fields[key]);
        }
        return this.db.pharmacy_location.update({
            where: { uid: locationUid },
            data: { ...fields, updated_by: adminUid },
        });
    }
    async addServiceArea(pharmacyUid, locationUid, data, adminUid) {
        await this.getLocation(pharmacyUid, locationUid);
        const state = await this.db.state.findFirst({
            where: {
                uid: data.state_uid,
                status: client_1.Status.ACTIVE,
                country: { status: client_1.Status.ACTIVE },
            },
        });
        if (!state)
            throw new common_1.BadRequestException("Active state not found");
        const from = data.effective_from ? new Date(data.effective_from) : null;
        const to = data.effective_to ? new Date(data.effective_to) : null;
        if (from && to && from > to)
            throw new common_1.BadRequestException("effective_to must not be before effective_from");
        try {
            return await (0, uid_1.withUidRetry)(() => this.db.$transaction(async (tx) => {
                const overlap = await tx.pharmacy_service_area.findFirst({
                    where: {
                        pharmacy_location_uid: locationUid,
                        state_uid: data.state_uid,
                        AND: [
                            ...(to
                                ? [
                                    {
                                        OR: [
                                            { effective_from: null },
                                            { effective_from: { lte: to } },
                                        ],
                                    },
                                ]
                                : []),
                            ...(from
                                ? [
                                    {
                                        OR: [
                                            { effective_to: null },
                                            { effective_to: { gte: from } },
                                        ],
                                    },
                                ]
                                : []),
                        ],
                    },
                });
                if (overlap)
                    throw new common_1.ConflictException("Coverage period overlaps an existing record");
                return tx.pharmacy_service_area.create({
                    data: {
                        uid: (0, uid_1.createUid)(),
                        pharmacy_location_uid: locationUid,
                        state_uid: data.state_uid,
                        effective_from: from,
                        effective_to: to,
                        created_by: adminUid,
                    },
                });
            }, { isolationLevel: client_1.Prisma.TransactionIsolationLevel.Serializable }));
        }
        catch (error) {
            if (error &&
                typeof error === "object" &&
                "code" in error &&
                error.code === "P2034")
                throw new common_1.ConflictException("Coverage changed concurrently; retry the request");
            throw error;
        }
    }
    async updateServiceArea(pharmacyUid, locationUid, areaUid, data, adminUid) {
        await this.getLocation(pharmacyUid, locationUid);
        this.rejectNulls(data);
        const area = await this.db.pharmacy_service_area.findFirst({
            where: { uid: areaUid, pharmacy_location_uid: locationUid },
        });
        if (!area)
            throw new common_1.NotFoundException("Service area not found");
        const end = data.effective_to === undefined
            ? area.effective_to
            : new Date(data.effective_to);
        if (area.effective_from && end && area.effective_from > end)
            throw new common_1.BadRequestException("effective_to must not be before effective_from");
        if (area.effective_to && end && end > area.effective_to)
            throw new common_1.BadRequestException("Coverage end cannot be extended; create a new coverage period");
        return this.db.pharmacy_service_area.update({
            where: { uid: areaUid },
            data: {
                ...(data.effective_to !== undefined && { effective_to: end }),
                ...(data.status !== undefined && { status: data.status }),
                updated_by: adminUid,
            },
        });
    }
    async getPharmacy(uid) {
        const pharmacy = await this.db.pharmacy.findUnique({ where: { uid } });
        if (!pharmacy)
            throw new common_1.NotFoundException("Pharmacy not found");
        return pharmacy;
    }
    async getLocation(pharmacyUid, uid) {
        const location = await this.db.pharmacy_location.findFirst({
            where: { uid, pharmacy_uid: pharmacyUid },
        });
        if (!location)
            throw new common_1.NotFoundException("Pharmacy location not found");
        return location;
    }
    async checkAddress(countryUid, stateUid) {
        const state = await this.db.state.findFirst({
            where: {
                uid: stateUid,
                country_uid: countryUid,
                status: client_1.Status.ACTIVE,
                country: { status: client_1.Status.ACTIVE },
            },
        });
        if (!state)
            throw new common_1.BadRequestException("State must belong to the selected active country");
    }
    text(value) {
        const result = value.trim();
        if (!result)
            throw new common_1.BadRequestException("Text fields cannot be blank");
        return result;
    }
    rejectNulls(value) {
        if (Object.values(value).some((item) => item === null))
            throw new common_1.BadRequestException("Fields cannot be null");
    }
};
exports.PharmacyService = PharmacyService;
exports.PharmacyService = PharmacyService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PharmacyService);
