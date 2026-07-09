import { AuthError } from './errors';
import type { SessionPayload } from './types';

const PROTECTED_API_PREFIXES = ['/api/projects', '/api/auth/me'] as const;

export function requireSession(session: SessionPayload | null): SessionPayload {
  if (!session) {
    throw new AuthError();
  }

  return session;
}

export function isProtectedApiPath(pathname: string): boolean {
  return PROTECTED_API_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export { PROTECTED_API_PREFIXES };
