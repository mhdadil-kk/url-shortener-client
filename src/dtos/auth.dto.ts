export interface RegisterRequestDto {
  email: string;
  password: string;
}

export interface VerifyOtpRequestDto {
  email: string;
  otp: string;
}

export interface ResendOtpRequestDto {
  email: string;
}

export interface LoginRequestDto {
  email: string;
  password: string;
}

export interface UserDto {
  _id: string;
  email: string;
  isVerified?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface RegisterResponseDto {
  email: string;
}

export interface AuthResponseDto {
  user: UserDto;
  token?: string;
}

export interface GetMeResponseDto {
  user: UserDto;
}
