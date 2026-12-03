import type { RegisterResult, User } from '../../types/auth.types';

export interface IAuthService {
  restoreSession(): Promise<User | null>;
  login(email: string, password: string): Promise<User>;
  register(email: string, password: string): Promise<RegisterResult>;
  verifyOtp(email: string, otp: string): Promise<User>;
  resendOtp(email: string): Promise<string>;
  logout(): Promise<void>;
}
