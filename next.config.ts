import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'randomuser.me',
        port: '',
        pathname: '/api/portraits/**',
      },
    ],
  },
  async redirects() {
    const to = (source: string, destination: string) => ({
      source,
      destination,
      statusCode: 301 as const,
    });
    return [
      to('/vinyl-fence/', 'https://ajfencemfg.com/fencing-services/vinyl/'),
      to('/chain-link-fence/', 'https://ajfencemfg.com/fencing-services/chain-link/'),
      to('/fence-installation/', 'https://ajfencemfg.com/fence-company/'),
      to('/fence-contractor/', 'https://ajfencemfg.com/fence-company/'),
      to('/home-fencing/', 'https://ajfencemfg.com/fence-company/'),
      to('/residential-fence/', 'https://ajfencemfg.com/fence-company/'),
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.ajfencemfg.com' }],
        destination: 'https://ajfencemfg.com/:path*',
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
