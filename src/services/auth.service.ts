import type { IAuthRepository } from '../interfaces/repositories/IAuthRepository';
import type { IAuthService } from '../interfaces/services/IAuthService';
import { AuthMapper } from '../mappers/auth.mapper';
import type { RegisterResult, User } from '../types/auth.types';

const TOKEN_STORAGE_KEY = 'token';

export class AuthService implements IAuthService {
  private readonly authRepository: IAuthRepository;

  constructor(authRepository: IAuthRepository) {
    this.authRepository = authRepository;
  }

  private saveToken(token?: string): void {
    if (token && typeof window !== 'undefined') {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    }
  }

  private clearToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  }

  public async restoreSession(): Promise<User | null> {
    try {
      return await this.authRepository.getMe();
    } catch {
      this.clearToken();
      return null;
    }
  }

  public async login(email: string, password: string): Promise<User> {
    const session = await this.authRepository.login(
      AuthMapper.toLoginRequestDto(email, password)
    );
    this.saveToken(session.token);
    return session.user;
  }

  public async register(email: string, password: string): Promise<RegisterResult> {
    return this.authRepository.register(AuthMapper.toRegisterRequestDto(email, password));
  }

  public async verifyOtp(email: string, otp: string): Promise<User> {
    const session = await this.authRepository.verifyOtp(
      AuthMapper.toVerifyOtpRequestDto(email, otp)
    );
    this.saveToken(session.token);
    return session.user;
  }

  public async resendOtp(email: string): Promise<string> {
    return this.authRepository.resendOtp(AuthMapper.toResendOtpRequestDto(email));
  }

  public async logout(): Promise<void> {
    try {
      await this.authRepository.logout();
    } finally {
      this.clearToken();
    }
  }
}
