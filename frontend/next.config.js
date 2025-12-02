/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  },
};

// Conditionally apply PWA wrapper
let config = nextConfig;
try {
  const withPWA = require('next-pwa')({
    dest: 'public',
    register: true,
    skipWaiting: true,
    disable: process.env.NODE_ENV === 'development',
    runtimeCaching: [],
  });
  config = withPWA(nextConfig);
} catch (error) {
  console.warn('PWA configuration skipped:', error.message);
}

module.exports = config;

