import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from "@nestjs/common";
import { Response } from "express";
import { apiError } from "./helper/api-response";

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(ApiExceptionFilter.name);

  catch(error: unknown, host: ArgumentsHost): void {
    const status =
      error instanceof HttpException
        ? error.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;
    const details =
      error instanceof HttpException ? error.getResponse() : undefined;
    const message =
      typeof details === "string"
        ? details
        : details && typeof details === "object" && "message" in details
          ? details.message
          : "Internal server error";
    if (status >= 500)
      this.logger.error(
        "API request failed",
        error instanceof Error ? error.stack : undefined,
      );
    host
      .switchToHttp()
      .getResponse<Response>()
      .status(status)
      .json(apiError(status, message));
  }
}
