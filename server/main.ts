import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./modules/app.module";
import { registerNextServices } from "./next-services";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  registerNextServices(app);

  await app.listen(3000);
  console.log(
    `🚀 Single Runtime Ready on http://localhost:3000 | Master PID: ${process.pid}`,
  );
}
bootstrap();
