import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@test/shared', '@test/auth', '@test/database'],
  serverExternalPackages: ['@prisma/client', 'jose'],
};

export default nextConfig;
