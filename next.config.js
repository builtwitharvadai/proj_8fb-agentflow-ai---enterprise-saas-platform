/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  output: 'standalone',
  typescript: {
    ignoreBuildErrors: false,
    tsconfigPath: './tsconfig.json',
  },
  experimental: {
    typedRoutes: true,
    serverActions: true,
  },
  images: {
    domains: ['images.unsplash.com'],
  },
};

export default nextConfig;
