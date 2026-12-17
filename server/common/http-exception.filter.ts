import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from "@nestjs/common";
import { Response } from "express";

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    console.log(`[9. Filter] Caught exception: ${exception.message}`);
    const res = host.switchToHttp().getResponse<Response>();
    const status = exception.getStatus();

    res.status(status).json({
      success: false,
      statusCode: status,
      backendPid: process.pid,
      message: exception.getResponse(),
    });
  }
}
