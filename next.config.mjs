/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },

  // ✅ Moved out of experimental (as of Next.js 15)
  serverExternalPackages: [
    '@noble/hashes',
    '@noble/curves',
    '@noble/secp256k1',
    'viem',
    'ethers',
  ],

  webpack: (config, { isServer }) => {
    // Handle node modules that need to be external
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        crypto: false,
      };
    }

    // Handle ESM packages
    config.externals.push('pino-pretty', 'lokijs', 'encoding');

    return config;
  },
};

export default nextConfig;
