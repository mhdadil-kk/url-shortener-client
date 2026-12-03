import { API_ROUTES } from '../constants/apiRoutes';
import type { ApiResponseDto } from '../dtos/api.dto';
import type {
  AuthResponseDto,
  GetMeResponseDto,
  LoginRequestDto,
  RegisterRequestDto,
  RegisterResponseDto,
  ResendOtpRequestDto,
  VerifyOtpRequestDto,
} from '../dtos/auth.dto';
import type { IAuthRepository } from '../interfaces/repositories/IAuthRepository';
import { AuthMapper } from '../mappers/auth.mapper';
import type { ApiClient } from '../services/api';
import { ApiClientError } from '../services/api';
import type { AuthSession, RegisterResult, User } from '../types/auth.types';

export class AuthRepository implements IAuthRepository {
  private readonly httpClient: ApiClient;

  constructor(httpClient: ApiClient) {
    this.httpClient = httpClient;
  }

  public async register(payload: RegisterRequestDto): Promise<RegisterResult> {
    const response = await this.httpClient.post<ApiResponseDto<RegisterResponseDto>>(
      API_ROUTES.AUTH.REGISTER,
      payload
    );

    if (!response.data) {
      throw new ApiClientError('Invalid registration response from server.', 500);
    }

    return AuthMapper.toRegisterResult(response.data, response.message);
  }

  public async verifyOtp(payload: VerifyOtpRequestDto): Promise<AuthSession> {
    const response = await this.httpClient.post<ApiResponseDto<AuthResponseDto>>(
      API_ROUTES.AUTH.VERIFY_OTP,
      payload
    );

    if (!response.data?.user) {
      throw new ApiClientError('Invalid verification response from server.', 500);
    }

    return AuthMapper.toAuthSession(response.data);
  }

  public async resendOtp(payload: ResendOtpRequestDto): Promise<string> {
    const response = await this.httpClient.post<ApiResponseDto<void>>(
      API_ROUTES.AUTH.RESEND_OTP,
      payload
    );

    return response.message || 'A new verification code has been sent!';
  }

  public async login(payload: LoginRequestDto): Promise<AuthSession> {
    const response = await this.httpClient.post<ApiResponseDto<AuthResponseDto>>(
      API_ROUTES.AUTH.LOGIN,
      payload
    );

    if (!response.data?.user) {
      throw new ApiClientError('Invalid login response from server.', 500);
    }

    return AuthMapper.toAuthSession(response.data);
  }

  public async getMe(): Promise<User> {
    const response = await this.httpClient.get<ApiResponseDto<GetMeResponseDto>>(
      API_ROUTES.AUTH.ME
    );

    if (!response.data?.user) {
      throw new ApiClientError('Unable to load user profile.', 500);
    }

    return AuthMapper.toUserDomain(response.data.user);
  }

  public async logout(): Promise<void> {
    await this.httpClient.post<ApiResponseDto<void>>(API_ROUTES.AUTH.LOGOUT);
  }
}
