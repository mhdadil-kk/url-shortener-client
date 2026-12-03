import type { IUrlRepository } from '../interfaces/repositories/IUrlRepository';
import type { IUrlService } from '../interfaces/services/IUrlService';
import { UrlMapper } from '../mappers/url.mapper';
import type { ShortUrl } from '../types/url.types';
import { normalizeUrl } from '../utils/urlNormalizer';
import { ApiClientError } from './api';

export class UrlService implements IUrlService {
  private readonly urlRepository: IUrlRepository;

  constructor(urlRepository: IUrlRepository) {
    this.urlRepository = urlRepository;
  }

  public async getUserUrls(): Promise<ShortUrl[]> {
    return this.urlRepository.getAll();
  }

  public async createShortUrl(
    originalUrl: string,
    existingUrls: ShortUrl[] = []
  ): Promise<ShortUrl> {
    const normalized = normalizeUrl(originalUrl);
    const duplicate = existingUrls.find(
      (item) => item.normalizedOriginalUrl === normalized
    );

    if (duplicate) {
      throw new ApiClientError(
        'You have already shortened this URL.',
        409,
        undefined,
        'URL_ALREADY_EXISTS'
      );
    }

    return this.urlRepository.create(UrlMapper.toCreateRequestDto(originalUrl));
  }

  public async deleteShortUrl(id: string): Promise<void> {
    await this.urlRepository.delete(id);
  }

  public mergeUniqueUrl(existingUrls: ShortUrl[], created: ShortUrl): ShortUrl[] {
    const filtered = existingUrls.filter(
      (item) =>
        item.id !== created.id &&
        item.normalizedOriginalUrl !== created.normalizedOriginalUrl
    );
    return [created, ...filtered];
  }
}
