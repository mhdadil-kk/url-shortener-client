import type {
  LoginRequestDto,
  RegisterRequestDto,
  ResendOtpRequestDto,
  VerifyOtpRequestDto,
} from '../../dtos/auth.dto';
import type { AuthSession, RegisterResult, User } from '../../types/auth.types';

export interface IAuthRepository {
  register(payload: RegisterRequestDto): Promise<RegisterResult>;
  verifyOtp(payload: VerifyOtpRequestDto): Promise<AuthSession>;
  resendOtp(payload: ResendOtpRequestDto): Promise<string>;
  login(payload: LoginRequestDto): Promise<AuthSession>;
  getMe(): Promise<User>;
  logout(): Promise<void>;
}
