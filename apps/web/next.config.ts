import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@test/shared'],
};

export default nextConfig;
