import type { ValidationFieldErrorDto } from '../dtos/api.dto';

export class ApiClientError extends Error {
  public readonly statusCode: number;
  public readonly code?: string;
  public readonly errors?: ValidationFieldErrorDto[];

  constructor(
    message: string,
    statusCode: number,
    errors?: ValidationFieldErrorDto[],
    code?: string
  ) {
    super(message);
    this.name = 'ApiClientError';
    this.statusCode = statusCode;
    this.errors = errors;
    this.code = code;
  }
}
