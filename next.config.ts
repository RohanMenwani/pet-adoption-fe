/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    // domains: ['localhost', 'www.google.com'],
    //  remotePatterns: [
    //   {
    //     protocol: 'https',
    //     hostname: 'images.unsplash.com',
    //   },
    //    {
    //     protocol: 'https',
    //     hostname: 'source.unsplash.com',
    //   },
      
    //   {
    //     protocol: 'https',
    //     hostname: 'images.pexels.com',
    //   },
    //   {
    //     protocol: 'https',
    //     hostname: 'via.placeholder.com',
    //   },
    //   {
    //     protocol: 'http',
    //     hostname: 'localhost',
    //   },
    // ],
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
};

module.exports = nextConfig;
