/**
 * Standard API response types
 */

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page?: number;
  pageSize?: number;
}

export interface ErrorResponse {
  error: string;
  statusCode: number;
  details?: string[];
}
