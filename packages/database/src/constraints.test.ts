import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { prisma } from './client';

const hasDatabase = Boolean(process.env.DATABASE_URL);

describe.skipIf(!hasDatabase)('database constraints', () => {
  beforeEach(async () => {
    await prisma.task.deleteMany();
    await prisma.user.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('enforces unique email addresses', async () => {
    await prisma.user.create({
      data: {
        email: 'duplicate@example.com',
        passwordHash: 'hash-1',
      },
    });

    await expect(
      prisma.user.create({
        data: {
          email: 'duplicate@example.com',
          passwordHash: 'hash-2',
        },
      }),
    ).rejects.toThrow();
  });

  it('enforces task foreign keys to users', async () => {
    await expect(
      prisma.task.create({
        data: {
          userId: 'missing-user-id',
          title: 'Orphan task',
        },
      }),
    ).rejects.toThrow();
  });

  it('cascades task deletion when a user is removed', async () => {
    const user = await prisma.user.create({
      data: {
        email: `cascade-${Date.now()}@example.com`,
        passwordHash: 'hash',
        tasks: {
          create: [{ title: 'Cascade me' }],
        },
      },
      include: { tasks: true },
    });

    const taskId = user.tasks[0]?.id;
    expect(taskId).toBeTruthy();

    await prisma.user.delete({ where: { id: user.id } });

    const orphanedTask = await prisma.task.findUnique({ where: { id: taskId } });
    expect(orphanedTask).toBeNull();
  });
});
