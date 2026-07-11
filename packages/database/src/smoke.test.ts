import { afterAll, describe, expect, it } from 'vitest';
import { prisma } from './client';

const hasDatabase = Boolean(process.env.DATABASE_URL);

describe.skipIf(!hasDatabase)('database smoke', () => {
  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('connects to Postgres', async () => {
    const result = await prisma.$queryRaw<Array<{ ok: number }>>`SELECT 1 as ok`;
    expect(result[0]?.ok).toBe(1);
  });

  it('can create and read a user with tasks', async () => {
    const user = await prisma.user.create({
      data: {
        email: `smoke-${Date.now()}@example.com`,
        passwordHash: 'hashed-password',
        tasks: {
          create: [{ title: 'First task' }],
        },
      },
      include: { tasks: true },
    });

    expect(user.tasks).toHaveLength(1);
    expect(user.tasks[0]?.title).toBe('First task');

    await prisma.user.delete({ where: { id: user.id } });
  });
});
