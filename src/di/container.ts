import { AuthRepository } from '../repositories/auth.repository';
import { UrlRepository } from '../repositories/url.repository';
import { apiClient } from '../services/api';
import { AuthService } from '../services/auth.service';
import { UrlService } from '../services/url.service';

export const authRepository = new AuthRepository(apiClient);
export const urlRepository = new UrlRepository(apiClient);

export const authService = new AuthService(authRepository);
export const urlService = new UrlService(urlRepository);
