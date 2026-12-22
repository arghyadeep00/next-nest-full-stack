import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { Prisma, Status } from "../../../../prisma/generated/prisma/client";
import { createUid, withUidRetry } from "../../../common/uid";
import { PrismaService } from "../../prisma/prisma.service";
import {
  CreateLocationDto,
  CreatePharmacyDto,
  CreateServiceAreaDto,
  UpdateLocationDto,
  UpdatePharmacyDto,
  UpdateServiceAreaDto,
} from "./dto/pharmacy.dto";

@Injectable()
export class PharmacyService {
  constructor(private readonly db: PrismaService) {}

  countries() {
    return this.db.country.findMany({
      where: { status: Status.ACTIVE },
      orderBy: { name: "asc" },
    });
  }

  states(countryUid?: string) {
    return this.db.state.findMany({
      where: {
        status: Status.ACTIVE,
        country: { status: Status.ACTIVE },
        ...(countryUid && { country_uid: countryUid }),
      },
      orderBy: { name: "asc" },
    });
  }

  create(data: CreatePharmacyDto, adminUid: string) {
    return withUidRetry(() =>
      this.db.pharmacy.create({
        data: {
          uid: createUid(),
          legal_name: this.text(data.legal_name),
          created_by: adminUid,
        },
      }),
    );
  }

  list() {
    return this.db.pharmacy.findMany({ orderBy: { legal_name: "asc" } });
  }

  async detail(uid: string) {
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
    if (!item) throw new NotFoundException("Pharmacy not found");
    return item;
  }

  async update(uid: string, data: UpdatePharmacyDto, adminUid: string) {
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

  async addLocation(
    pharmacyUid: string,
    data: CreateLocationDto,
    adminUid: string,
  ) {
    await this.getPharmacy(pharmacyUid);
    await this.checkAddress(data.country_uid, data.state_uid);
    return withUidRetry(() =>
      this.db.pharmacy_location.create({
        data: {
          ...data,
          name: this.text(data.name),
          city: this.text(data.city),
          address_line_1: this.text(data.address_line_1),
          postal_code: this.text(data.postal_code),
          uid: createUid(),
          pharmacy_uid: pharmacyUid,
          created_by: adminUid,
        },
      }),
    );
  }

  async updateLocation(
    pharmacyUid: string,
    locationUid: string,
    data: UpdateLocationDto,
    adminUid: string,
  ) {
    const location = await this.getLocation(pharmacyUid, locationUid);
    this.rejectNulls(data);
    await this.checkAddress(
      data.country_uid ?? location.country_uid,
      data.state_uid ?? location.state_uid,
    );
    const fields = { ...data };
    for (const key of [
      "name",
      "city",
      "address_line_1",
      "postal_code",
    ] as const) {
      if (fields[key] !== undefined) fields[key] = this.text(fields[key]);
    }
    return this.db.pharmacy_location.update({
      where: { uid: locationUid },
      data: { ...fields, updated_by: adminUid },
    });
  }

  async addServiceArea(
    pharmacyUid: string,
    locationUid: string,
    data: CreateServiceAreaDto,
    adminUid: string,
  ) {
    await this.getLocation(pharmacyUid, locationUid);
    const state = await this.db.state.findFirst({
      where: {
        uid: data.state_uid,
        status: Status.ACTIVE,
        country: { status: Status.ACTIVE },
      },
    });
    if (!state) throw new BadRequestException("Active state not found");
    const from = data.effective_from ? new Date(data.effective_from) : null;
    const to = data.effective_to ? new Date(data.effective_to) : null;
    if (from && to && from > to)
      throw new BadRequestException(
        "effective_to must not be before effective_from",
      );
    try {
      return await withUidRetry(() =>
        this.db.$transaction(
          async (tx) => {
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
              throw new ConflictException(
                "Coverage period overlaps an existing record",
              );
            return tx.pharmacy_service_area.create({
              data: {
                uid: createUid(),
                pharmacy_location_uid: locationUid,
                state_uid: data.state_uid,
                effective_from: from,
                effective_to: to,
                created_by: adminUid,
              },
            });
          },
          { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
        ),
      );
    } catch (error) {
      if (
        error &&
        typeof error === "object" &&
        "code" in error &&
        error.code === "P2034"
      )
        throw new ConflictException(
          "Coverage changed concurrently; retry the request",
        );
      throw error;
    }
  }

  async updateServiceArea(
    pharmacyUid: string,
    locationUid: string,
    areaUid: string,
    data: UpdateServiceAreaDto,
    adminUid: string,
  ) {
    await this.getLocation(pharmacyUid, locationUid);
    this.rejectNulls(data);
    const area = await this.db.pharmacy_service_area.findFirst({
      where: { uid: areaUid, pharmacy_location_uid: locationUid },
    });
    if (!area) throw new NotFoundException("Service area not found");
    const end =
      data.effective_to === undefined
        ? area.effective_to
        : new Date(data.effective_to);
    if (area.effective_from && end && area.effective_from > end)
      throw new BadRequestException(
        "effective_to must not be before effective_from",
      );
    if (area.effective_to && end && end > area.effective_to)
      throw new BadRequestException(
        "Coverage end cannot be extended; create a new coverage period",
      );
    return this.db.pharmacy_service_area.update({
      where: { uid: areaUid },
      data: {
        ...(data.effective_to !== undefined && { effective_to: end }),
        ...(data.status !== undefined && { status: data.status }),
        updated_by: adminUid,
      },
    });
  }

  private async getPharmacy(uid: string) {
    const pharmacy = await this.db.pharmacy.findUnique({ where: { uid } });
    if (!pharmacy) throw new NotFoundException("Pharmacy not found");
    return pharmacy;
  }

  private async getLocation(pharmacyUid: string, uid: string) {
    const location = await this.db.pharmacy_location.findFirst({
      where: { uid, pharmacy_uid: pharmacyUid },
    });
    if (!location) throw new NotFoundException("Pharmacy location not found");
    return location;
  }

  private async checkAddress(countryUid: string, stateUid: string) {
    const state = await this.db.state.findFirst({
      where: {
        uid: stateUid,
        country_uid: countryUid,
        status: Status.ACTIVE,
        country: { status: Status.ACTIVE },
      },
    });
    if (!state)
      throw new BadRequestException(
        "State must belong to the selected active country",
      );
  }

  private text(value: string): string {
    const result = value.trim();
    if (!result) throw new BadRequestException("Text fields cannot be blank");
    return result;
  }

  private rejectNulls(value: object) {
    if (Object.values(value).some((item) => item === null))
      throw new BadRequestException("Fields cannot be null");
  }
}
