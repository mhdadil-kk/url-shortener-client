export interface CreateUrlRequestDto {
  originalUrl: string;
}

export interface UrlDto {
  _id: string;
  originalUrl: string;
  shortCode: string;
  clicks: number;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface UrlListResponseDto {
  urls: UrlDto[];
}

export interface SingleUrlResponseDto {
  url: UrlDto;
}
