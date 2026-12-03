import type { ValidationFieldErrorDto } from '../dtos/api.dto';
import { ApiClientError } from '../utils/errors';

const VITE_API_BASE_URL =
  (import.meta as { env?: { VITE_API_BASE_URL?: string } }).env?.VITE_API_BASE_URL ||
  'http://localhost:5000';

const DEFAULT_BASE_URL = VITE_API_BASE_URL.replace(/\/$/, '');

interface ParsedErrorPayload {
  message?: string;
  code?: string;
  errors?: ValidationFieldErrorDto[];
}

export class ApiClient {
  private readonly baseUrl: string;

  constructor(baseUrl: string = DEFAULT_BASE_URL) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
  }

  public getBaseUrl(): string {
    return this.baseUrl;
  }

  public get<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'GET' });
  }

  public post<T>(endpoint: string, body?: unknown, options: RequestInit = {}): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: body !== undefined ? JSON.stringify(body) : options.body,
    });
  }

  public delete<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' });
  }

  public async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...((options.headers as Record<string, string>) || {}),
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config: RequestInit = {
      ...options,
      headers,
      credentials: 'include',
    };

    try {
      const res = await fetch(url, config);
      const data = (await res.json().catch(() => ({}))) as ParsedErrorPayload;

      if (!res.ok) {
        const errorMessage = data.message || `Request failed with status ${res.status}`;
        throw new ApiClientError(errorMessage, res.status, data.errors, data.code);
      }

      return data as T;
    } catch (error: unknown) {
      if (error instanceof ApiClientError) {
        throw error;
      }
      throw new ApiClientError(
        'Unable to connect to the server. Please check your connection.',
        0
      );
    }
  }
}

export const apiClient = new ApiClient();
export { ApiClientError };
