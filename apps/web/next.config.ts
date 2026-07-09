import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: [
    '@test/shared',
    '@test/auth',
    '@test/api-client',
    '@test/database',
    '@test/ingest',
  ],
};

export default nextConfig;
