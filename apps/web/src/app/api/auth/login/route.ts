import { NextResponse } from 'next/server';
import { createLoginSession, sessionCookieOptions } from '@/lib/auth/server';

type LoginBody = {
  email?: string;
};

export async function POST(request: Request) {
  let body: LoginBody;

  try {
    body = (await request.json()) as LoginBody;
  } catch {
    return NextResponse.json(
      { error: { code: 'INVALID_JSON', message: 'Request body must be valid JSON' } },
      { status: 400 },
    );
  }

  const email = body.email?.trim();
  if (!email) {
    return NextResponse.json(
      { error: { code: 'VALIDATION_ERROR', message: 'email is required' } },
      { status: 400 },
    );
  }

  const { token, user } = await createLoginSession(email);
  const response = NextResponse.json({ user });
  response.cookies.set(sessionCookieOptions(token));
  return response;
}
