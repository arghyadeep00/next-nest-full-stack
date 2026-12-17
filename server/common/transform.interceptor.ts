import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from "@nestjs/common";
import { Observable } from "rxjs";
import { map, tap } from "rxjs/operators";

@Injectable()
export class TransformInterceptor implements NestInterceptor {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  intercept(_context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log("[3. Interceptor - Pre] Before controller");
    const start = Date.now();

    return next.handle().pipe(
      tap(() =>
        console.log(
          `[8. Interceptor - Post] Finished in ${Date.now() - start}ms`,
        ),
      ),
      map((data) => ({
        success: true,
        backendPid: process.pid, // Proves NestJS process ID
        data,
      })),
    );
  }
}
