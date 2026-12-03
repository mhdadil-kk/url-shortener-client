import type {
  AuthResponseDto,
  LoginRequestDto,
  RegisterRequestDto,
  RegisterResponseDto,
  ResendOtpRequestDto,
  UserDto,
  VerifyOtpRequestDto,
} from '../dtos/auth.dto';
import type { AuthSession, RegisterResult, User } from '../types/auth.types';

export class AuthMapper {
  public static toUserDomain(dto: UserDto): User {
    return {
      id: dto._id,
      email: dto.email,
      isVerified: Boolean(dto.isVerified ?? true),
      createdAt: dto.createdAt,
      updatedAt: dto.updatedAt,
    };
  }

  public static toAuthSession(dto: AuthResponseDto): AuthSession {
    return {
      user: AuthMapper.toUserDomain(dto.user),
      token: dto.token,
    };
  }

  public static toRegisterResult(
    dto: RegisterResponseDto,
    message?: string
  ): RegisterResult {
    return {
      email: dto.email,
      message: message || 'Registration initiated. Please verify your email.',
    };
  }

  public static toRegisterRequestDto(email: string, password: string): RegisterRequestDto {
    return {
      email: email.trim(),
      password,
    };
  }

  public static toVerifyOtpRequestDto(email: string, otp: string): VerifyOtpRequestDto {
    return {
      email: email.trim(),
      otp: otp.trim(),
    };
  }

  public static toResendOtpRequestDto(email: string): ResendOtpRequestDto {
    return {
      email: email.trim(),
    };
  }

  public static toLoginRequestDto(email: string, password: string): LoginRequestDto {
    return {
      email: email.trim(),
      password,
    };
  }
}
