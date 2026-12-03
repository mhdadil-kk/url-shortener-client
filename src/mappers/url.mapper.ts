import { API_ROUTES } from '../constants/apiRoutes';
import type { CreateUrlRequestDto, UrlDto } from '../dtos/url.dto';
import type { ShortUrl } from '../types/url.types';
import { normalizeUrl } from '../utils/urlNormalizer';

export class UrlMapper {
  public static toDomain(dto: UrlDto, baseUrl: string): ShortUrl {
    const cleanBase = baseUrl.replace(/\/$/, '');
    return {
      id: dto._id,
      originalUrl: dto.originalUrl,
      normalizedOriginalUrl: normalizeUrl(dto.originalUrl),
      shortCode: dto.shortCode,
      shortUrl: `${cleanBase}${API_ROUTES.URLS.REDIRECT_PATH(dto.shortCode)}`,
      clicks: dto.clicks,
      userId: dto.userId,
      createdAt: dto.createdAt,
      updatedAt: dto.updatedAt,
    };
  }

  public static toDomainList(dtos: UrlDto[], baseUrl: string): ShortUrl[] {
    return dtos.map((dto) => UrlMapper.toDomain(dto, baseUrl));
  }

  public static toCreateRequestDto(originalUrl: string): CreateUrlRequestDto {
    return {
      originalUrl: originalUrl.trim(),
    };
  }
}
