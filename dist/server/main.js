"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./modules/app.module");
const next_services_1 = require("./next-services");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    const swaggerConfig = new swagger_1.DocumentBuilder()
        .setTitle("InspirelyMD API")
        .setDescription("InspirelyMD backend API")
        .setVersion("1.0")
        .addCookieAuth("platform_admin_access", { type: "apiKey", in: "cookie" }, "platform_admin_access")
        .addCookieAuth("clinic_access_token", { type: "apiKey", in: "cookie" }, "clinic_access_token")
        .addCookieAuth("clinic_refresh_token", { type: "apiKey", in: "cookie" }, "clinic_refresh_token")
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, swaggerConfig);
    swagger_1.SwaggerModule.setup("api/docs", app, document);
    (0, next_services_1.registerNextServices)(app);
    await app.listen(3000);
    console.log(`Single Runtime Ready on http://localhost:3000 | Master PID: ${process.pid}`);
}
bootstrap();
