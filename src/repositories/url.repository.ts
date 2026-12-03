import { API_ROUTES } from '../constants/apiRoutes';
import type { ApiResponseDto } from '../dtos/api.dto';
import type {
  CreateUrlRequestDto,
  SingleUrlResponseDto,
  UrlListResponseDto,
} from '../dtos/url.dto';
import type { IUrlRepository } from '../interfaces/repositories/IUrlRepository';
import { UrlMapper } from '../mappers/url.mapper';
import type { ApiClient } from '../services/api';
import { ApiClientError } from '../services/api';
import type { ShortUrl } from '../types/url.types';

export class UrlRepository implements IUrlRepository {
  private readonly httpClient: ApiClient;

  constructor(httpClient: ApiClient) {
    this.httpClient = httpClient;
  }

  public async getAll(): Promise<ShortUrl[]> {
    const response = await this.httpClient.get<ApiResponseDto<UrlListResponseDto>>(
      API_ROUTES.URLS.BASE
    );

    const urls = response.data?.urls ?? [];
    return UrlMapper.toDomainList(urls, this.httpClient.getBaseUrl());
  }

  public async create(payload: CreateUrlRequestDto): Promise<ShortUrl> {
    const response = await this.httpClient.post<ApiResponseDto<SingleUrlResponseDto>>(
      API_ROUTES.URLS.BASE,
      payload
    );

    if (!response.data?.url) {
      throw new ApiClientError('Invalid URL creation response from server.', 500);
    }

    return UrlMapper.toDomain(response.data.url, this.httpClient.getBaseUrl());
  }

  public async delete(id: string): Promise<void> {
    await this.httpClient.delete<ApiResponseDto<void>>(API_ROUTES.URLS.BY_ID(id));
  }
}
