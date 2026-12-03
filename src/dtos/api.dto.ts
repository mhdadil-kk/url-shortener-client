export interface ValidationFieldErrorDto {
  field: string;
  message: string;
}

export interface ApiResponseDto<T = unknown> {
  status: 'success' | 'fail' | 'error';
  message?: string;
  code?: string;
  results?: number;
  data?: T;
  errors?: ValidationFieldErrorDto[];
}
