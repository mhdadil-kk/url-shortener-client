export interface User {
  id: string;
  email: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthSession {
  user: User;
  token?: string;
}

export interface RegisterResult {
  email: string;
  message: string;
}
