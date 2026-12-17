export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  error?: unknown;
}

export function apiSuccess<T = unknown>(
  message = 'Success',
  data?: T,
): ApiResponse<T> {
  return {
    success: true,
    message,
    ...(data !== undefined && { data }),
  };
}

export function apiError(
  message = 'Something went wrong',
  error?: unknown,
): ApiResponse<null> {
  return {
    success: false,
    message,
    ...(error !== undefined && { error }),
  };
}