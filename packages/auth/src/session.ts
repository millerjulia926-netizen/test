import { SignJWT, jwtVerify } from 'jose';
import type { SessionPayload } from './types';

const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

function getSecretKey(secret: string): Uint8Array {
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(payload: SessionPayload, secret: string): Promise<string> {
  return new SignJWT({ email: payload.email })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(getSecretKey(secret));
}

export async function validateSessionToken(
  token: string | null | undefined,
  secret: string,
): Promise<SessionPayload | null> {
  if (!token?.trim()) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, getSecretKey(secret));
    const sub = payload.sub;
    const email = payload.email;

    if (typeof sub !== 'string' || typeof email !== 'string') {
      return null;
    }

    return { sub, email };
  } catch {
    return null;
  }
}
