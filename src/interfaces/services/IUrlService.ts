import type { ShortUrl } from '../../types/url.types';

export interface IUrlService {
  getUserUrls(): Promise<ShortUrl[]>;
  createShortUrl(originalUrl: string, existingUrls?: ShortUrl[]): Promise<ShortUrl>;
  deleteShortUrl(id: string): Promise<void>;
  mergeUniqueUrl(existingUrls: ShortUrl[], created: ShortUrl): ShortUrl[];
}
