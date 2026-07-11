import { NextResponse } from 'next/server';
import { createSessionForUser, registerUser, UserAuthError } from '@/lib/auth/users';
import { sessionCookieOptions } from '@/lib/auth/server';

type SignupBody = {
  email?: string;
  password?: string;
};

export async function POST(request: Request) {
  let body: SignupBody;

  try {
    body = (await request.json()) as SignupBody;
  } catch {
    return NextResponse.json(
      { error: { code: 'INVALID_JSON', message: 'Request body must be valid JSON' } },
      { status: 400 },
    );
  }

  const email = body.email?.trim();
  const password = body.password ?? '';

  if (!email) {
    return NextResponse.json(
      { error: { code: 'VALIDATION_ERROR', message: 'email is required' } },
      { status: 400 },
    );
  }

  try {
    const user = await registerUser(email, password);
    const { token } = await createSessionForUser(user);
    const response = NextResponse.json({ user });
    response.cookies.set(sessionCookieOptions(token));
    return response;
  } catch (error) {
    if (error instanceof UserAuthError) {
      const status = error.code === 'EMAIL_EXISTS' ? 409 : 400;
      return NextResponse.json({ error: { code: error.code, message: error.message } }, { status });
    }

    throw error;
  }
}
