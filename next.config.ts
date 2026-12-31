import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // this folder is a complete project, even inside a larger repository
  turbopack: { root: import.meta.dirname },
  // one public address, so search engines do not see every page twice
  async redirects() {
    return [{ source: '/:path*', has: [{ type: 'host', value: 'www.sunstroke.live' }], destination: 'https://sunstroke.live/:path*', permanent: true }];
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },
};

export default nextConfig;
