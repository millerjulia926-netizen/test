export const MIN_PASSWORD_LENGTH = 8;
export const MAX_LOGIN_ATTEMPTS = 5;
export const LOGIN_LOCKOUT_MINUTES = 15;

export type User = {
  id: string;
  email: string;
  createdAt: Date;
};

export type AuthErrorCode =
  'EMAIL_EXISTS' | 'PASSWORD_TOO_SHORT' | 'INVALID_CREDENTIALS' | 'ACCOUNT_LOCKED';

export function validatePasswordLength(password: string): {
  valid: boolean;
  minLength: number;
} {
  return {
    valid: password.length >= MIN_PASSWORD_LENGTH,
    minLength: MIN_PASSWORD_LENGTH,
  };
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}
