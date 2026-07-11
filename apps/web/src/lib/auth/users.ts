import { createSessionToken } from '@test/auth';
import { hashPassword, verifyPassword } from '@test/auth/password';
import { prisma } from '@test/database';
import {
  LOGIN_LOCKOUT_MINUTES,
  MAX_LOGIN_ATTEMPTS,
  normalizeEmail,
  validatePasswordLength,
} from '@test/shared';
import { getSessionSecret } from './config';

export type AuthUser = {
  id: string;
  email: string;
};

export class UserAuthError extends Error {
  constructor(
    readonly code: 'EMAIL_EXISTS' | 'PASSWORD_TOO_SHORT' | 'INVALID_CREDENTIALS' | 'ACCOUNT_LOCKED',
    message: string,
  ) {
    super(message);
    this.name = 'UserAuthError';
  }
}

export async function createSessionForUser(user: AuthUser) {
  const token = await createSessionToken({ sub: user.id, email: user.email }, getSessionSecret());

  return { token, user };
}

export async function registerUser(email: string, password: string): Promise<AuthUser> {
  const normalizedEmail = normalizeEmail(email);
  const passwordCheck = validatePasswordLength(password);

  if (!passwordCheck.valid) {
    throw new UserAuthError(
      'PASSWORD_TOO_SHORT',
      `Password must be at least ${passwordCheck.minLength} characters`,
    );
  }

  const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (existing) {
    throw new UserAuthError('EMAIL_EXISTS', 'An account with this email already exists');
  }

  const user = await prisma.user.create({
    data: {
      email: normalizedEmail,
      passwordHash: hashPassword(password),
    },
  });

  return { id: user.id, email: user.email };
}

export async function authenticateUser(email: string, password: string): Promise<AuthUser> {
  const normalizedEmail = normalizeEmail(email);
  const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });

  if (!user) {
    throw new UserAuthError('INVALID_CREDENTIALS', 'Invalid email or password');
  }

  if (user.lockedUntil && user.lockedUntil > new Date()) {
    throw new UserAuthError('ACCOUNT_LOCKED', 'Too many failed attempts. Try again later.');
  }

  if (!verifyPassword(password, user.passwordHash)) {
    const failedLoginAttempts = user.failedLoginAttempts + 1;
    const lockedUntil =
      failedLoginAttempts >= MAX_LOGIN_ATTEMPTS
        ? new Date(Date.now() + LOGIN_LOCKOUT_MINUTES * 60 * 1000)
        : null;

    await prisma.user.update({
      where: { id: user.id },
      data: {
        failedLoginAttempts,
        lockedUntil,
      },
    });

    throw new UserAuthError('INVALID_CREDENTIALS', 'Invalid email or password');
  }

  if (user.failedLoginAttempts > 0 || user.lockedUntil) {
    await prisma.user.update({
      where: { id: user.id },
      data: {
        failedLoginAttempts: 0,
        lockedUntil: null,
      },
    });
  }

  return { id: user.id, email: user.email };
}
