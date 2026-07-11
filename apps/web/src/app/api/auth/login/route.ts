import { NextResponse } from 'next/server';
import { authenticateUser, createSessionForUser, UserAuthError } from '@/lib/auth/users';
import { sessionCookieOptions } from '@/lib/auth/server';

type LoginBody = {
  email?: string;
  password?: string;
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
  const password = body.password ?? '';

  if (!email || !password) {
    return NextResponse.json(
      { error: { code: 'VALIDATION_ERROR', message: 'email and password are required' } },
      { status: 400 },
    );
  }

  try {
    const user = await authenticateUser(email, password);
    const { token } = await createSessionForUser(user);
    const response = NextResponse.json({ user });
    response.cookies.set(sessionCookieOptions(token));
    return response;
  } catch (error) {
    if (error instanceof UserAuthError) {
      const status = error.code === 'ACCOUNT_LOCKED' ? 423 : 401;
      return NextResponse.json({ error: { code: error.code, message: error.message } }, { status });
    }

    throw error;
  }
}
