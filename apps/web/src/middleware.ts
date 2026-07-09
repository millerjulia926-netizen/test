import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isProtectedApiPath, validateSessionToken } from '@test/auth';
import { getSessionSecret, SESSION_COOKIE } from './lib/auth/config';

export async function middleware(request: NextRequest) {
  if (!isProtectedApiPath(request.nextUrl.pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = await validateSessionToken(token, getSessionSecret());

  if (!session) {
    return NextResponse.json(
      { error: { code: 'UNAUTHORIZED', message: 'Authentication required' } },
      { status: 401 },
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/api/projects/:path*', '/api/auth/me'],
};
