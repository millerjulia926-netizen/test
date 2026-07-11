import { afterAll, afterEach, describe, expect, it } from 'vitest';
import { prisma } from '@test/database';
import { authenticateUser, createSessionForUser, registerUser } from './users';

const hasDatabase = Boolean(process.env.DATABASE_URL);

describe.skipIf(!hasDatabase)('auth user flows', () => {
  const createdUserIds: string[] = [];

  afterEach(async () => {
    if (createdUserIds.length > 0) {
      await prisma.task.deleteMany({ where: { userId: { in: createdUserIds } } });
      await prisma.user.deleteMany({ where: { id: { in: createdUserIds } } });
      createdUserIds.length = 0;
    }
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('registers a user with a hashed password and creates a session', async () => {
    const email = `signup-${Date.now()}@example.com`;
    const user = await registerUser(email, 'longenough');
    createdUserIds.push(user.id);

    const stored = await prisma.user.findUnique({ where: { id: user.id } });
    expect(stored?.passwordHash.startsWith('scrypt:')).toBe(true);

    const session = await createSessionForUser(user);
    expect(session.token).toBeTruthy();
  });

  it('rejects duplicate signups', async () => {
    const email = `duplicate-${Date.now()}@example.com`;
    const user = await registerUser(email, 'longenough');
    createdUserIds.push(user.id);

    await expect(registerUser(email, 'anotherpass')).rejects.toMatchObject({
      code: 'EMAIL_EXISTS',
    });
  });

  it('authenticates valid credentials and rejects invalid ones', async () => {
    const email = `login-${Date.now()}@example.com`;
    const user = await registerUser(email, 'longenough');
    createdUserIds.push(user.id);

    await expect(authenticateUser(email, 'longenough')).resolves.toEqual(user);
    await expect(authenticateUser(email, 'wrong-password')).rejects.toMatchObject({
      code: 'INVALID_CREDENTIALS',
    });
  });
});
