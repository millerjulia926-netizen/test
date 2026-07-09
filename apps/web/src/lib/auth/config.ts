export const SESSION_COOKIE = 'prd_session';

export function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('SESSION_SECRET must be set in production');
    }
    return 'dev-session-secret-change-me';
  }
  return secret;
}

export function userIdFromEmail(email: string): string {
  return `user_${email
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')}`;
}
