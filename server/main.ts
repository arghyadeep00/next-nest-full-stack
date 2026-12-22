import "reflect-metadata";
import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { AppModule } from "./modules/app.module";
import { registerNextServices } from "./next-services";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle("InspirelyMD API")
    .setDescription("InspirelyMD backend API")
    .setVersion("1.0")
    .addCookieAuth(
      "platform_admin_access",
      { type: "apiKey", in: "cookie" },
      "platform_admin_access",
    )
    .addCookieAuth(
      "clinic_access_token",
      { type: "apiKey", in: "cookie" },
      "clinic_access_token",
    )
    .addCookieAuth(
      "clinic_refresh_token",
      { type: "apiKey", in: "cookie" },
      "clinic_refresh_token",
    )
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup("api/docs", app, document);

  registerNextServices(app);

  await app.listen(3000);
  console.log(
    `Single Runtime Ready on http://localhost:3000 | Master PID: ${process.pid}`,
  );
}

bootstrap();
