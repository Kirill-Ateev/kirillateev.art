import { linguiMacroSwcPlugin } from '@lingui/swc-plugin/options';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
  turbopack: {
    rules: {
      '*.po': {
        loaders: ['@lingui/loader'],
        as: '*.js',
      },
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    },
  },
  // async redirects() {
  //   return [
  //     {
  //       source: '/',
  //       destination: '/en',
  //       basePath: false,
  //       permanent: false,
  //     },
  //   ];
  // },
  // basePath: '/personal-landing',
  // assetPrefix: '/personal-landing/',
  experimental: {
    swcPlugins: [
      linguiMacroSwcPlugin({
        useLinguiV5IdGeneration: true,
      }),
    ],
  },
};

export default nextConfig;
