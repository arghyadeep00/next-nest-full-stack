"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./modules/app.module");
const next_services_1 = require("./next-services");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    (0, next_services_1.registerNextServices)(app);
    await app.listen(3000);
    console.log(`🚀 Single Runtime Ready on http://localhost:3000 | Master PID: ${process.pid}`);
}
bootstrap();
