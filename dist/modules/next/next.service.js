"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NextService = void 0;
const common_1 = require("@nestjs/common");
const next_1 = __importDefault(require("next"));
let NextService = class NextService {
    async onModuleInit() {
        console.log("Module initialized: NextService😂");
        const dev = process.env.NODE_ENV !== "production";
        this.nextApp = (0, next_1.default)({ dev });
        await this.nextApp.prepare();
    }
    handle(req, res) {
        return this.nextApp.getRequestHandler()(req, res);
    }
};
exports.NextService = NextService;
exports.NextService = NextService = __decorate([
    (0, common_1.Injectable)()
], NextService);
