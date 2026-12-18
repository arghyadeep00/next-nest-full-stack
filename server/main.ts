import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { AppModule } from "./modules/app.module";
import { registerNextServices } from "./next-services";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const swaggerConfig = new DocumentBuilder()
    .setTitle("InspirelyMD API")
    .setDescription("InspirelyMD backend API")
    .setVersion("1.0")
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
