export const API_ROUTES = {
  AUTH: {
    REGISTER: '/api/auth/register',
    VERIFY_OTP: '/api/auth/verify-otp',
    RESEND_OTP: '/api/auth/resend-otp',
    LOGIN: '/api/auth/login',
    ME: '/api/auth/me',
    LOGOUT: '/api/auth/logout',
  },
  URLS: {
    BASE: '/api/urls',
    BY_ID: (id: string) => `/api/urls/${id}`,
    REDIRECT_PATH: (shortCode: string) => `/s/${shortCode}`,
  },
} as const;
