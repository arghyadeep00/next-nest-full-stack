export interface ApiSuccessResponse<T> {
  success: true;
  message?: string;
  data?: T;
}

export interface ApiErrorResponse {
  success: false;
  statusCode: number;
  message: unknown;
}

export function apiSuccess<T>(
  data?: T,
  message?: string,
): ApiSuccessResponse<T> {
  return {
    success: true,
    ...(message !== undefined && { message }),
    ...(data !== undefined && { data }),
  };
}

export function apiError(
  statusCode: number,
  message: unknown,
): ApiErrorResponse {
  return { success: false, statusCode, message };
}
