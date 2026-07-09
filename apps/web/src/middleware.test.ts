import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';
import { middleware } from '@/middleware';

describe('auth middleware', () => {
  it('rejects unauthenticated protected API calls', async () => {
    const request = new NextRequest('http://localhost/api/projects');
    const response = await middleware(request);

    expect(response?.status).toBe(401);
    await expect(response?.json()).resolves.toEqual({
      error: { code: 'UNAUTHORIZED', message: 'Authentication required' },
    });
  });

  it('allows public auth routes without a session', async () => {
    const request = new NextRequest('http://localhost/api/auth/login', { method: 'POST' });
    const response = await middleware(request);

    expect(response?.status).not.toBe(401);
  });
});
