import { cookies } from 'next/headers';
import { createSessionToken, validateSessionToken } from '@test/auth';
import { getSessionSecret, SESSION_COOKIE, userIdFromEmail } from './config';

export async function getServerSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  return validateSessionToken(token, getSessionSecret());
}

export async function createLoginSession(email: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const sub = userIdFromEmail(normalizedEmail);
  const token = await createSessionToken({ sub, email: normalizedEmail }, getSessionSecret());
  return {
    token,
    user: { id: sub, email: normalizedEmail },
  };
}

export function sessionCookieOptions(token: string) {
  return {
    name: SESSION_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  };
}

export function clearSessionCookieOptions() {
  return {
    name: SESSION_COOKIE,
    value: '',
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  };
}
