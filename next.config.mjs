/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow static image imports from src/assets
  images: {
    domains: [],
    unoptimized: false,
  },
  experimental: {},
  async redirects() {
    return [
      {
        source: '/development',
        destination: '/hireadeveloper',
        permanent: true,
      },
      {
        source: '/outsourced-support',
        destination: '/dedicated-tech-support',
        permanent: true,
      },
      {
        source: '/services',
        destination: '/#services',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
