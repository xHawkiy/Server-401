export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export function successResponse<T>(data: T, message?: string): ApiResponse<T> {
  return {
    success: true,
    data,
    ...(message ? { message } : {}),
  };
}

export function errorResponse(message: string): ApiResponse<never> {
  return {
    success: false,
    message,
  };
}
