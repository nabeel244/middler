import { createRequire } from 'module';

const require = createRequire(import.meta.url);

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/blog/:slug*',
        destination: 'https://primary-production-bf78.up.railway.app/:slug*',
      },
    ];
  },
};

export default nextConfig;
