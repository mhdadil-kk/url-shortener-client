import type { CreateUrlRequestDto } from '../../dtos/url.dto';
import type { ShortUrl } from '../../types/url.types';

export interface IUrlRepository {
  getAll(): Promise<ShortUrl[]>;
  create(payload: CreateUrlRequestDto): Promise<ShortUrl>;
  delete(id: string): Promise<void>;
}
