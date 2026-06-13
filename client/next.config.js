/** @type {import('next').NextConfig} */

const applicationRuntimeArchitectureDirectives = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
};

module.exports = applicationRuntimeArchitectureDirectives;