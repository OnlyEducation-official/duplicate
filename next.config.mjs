import NextBundleAnalyzer from "@next/bundle-analyzer";
import { hostname } from "os";
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,

  compress: true,
  swcMinify: true,

  eslint: {
    ignoreDuringBuilds: true,
  },

  env: {
    MEILISEARCH_API_KEY: process.env.NEXT_PUBLIC_MEILISEARCH_API_KEY,
    MEILISEARCH_URL: process.env.NEXT_PUBLIC_MEILISEARCH_URL,
  },

  experimental: {
    scrollRestoration: true,

    optimizePackageImports: [
      "lucide-react",
      "@radix-ui/react-dialog",
      "@radix-ui/react-dropdown-menu",
      "@radix-ui/react-tabs",
      "@radix-ui/react-popover",
      "@radix-ui/react-toast",
      "@radix-ui/react-tooltip",
      "@radix-ui/react-navigation-menu",
      "react-modal", 
      "d3-geo", 
      "d3-scale", 
      "react-datepicker", 
      "cmdk", 
      "react-simple-wysiwyg", 
      "@google/generative-ai", 
    ],
  },

  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? {
            exclude: ["error"],
          }
        : false,
  },

  modularizeImports: {
    "lucide-react": {
      transform: "lucide-react/dist/esm/icons/{{member}}",
    },
  },

  transpilePackages: ["geist"],

  images: {
    formats: ["image/avif", "image/webp"],

    deviceSizes: [640, 750, 828, 1080, 1200, 1920],

    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],

    remotePatterns: [
      { hostname: "images.unsplash.com" },
      { hostname: "media0.giphy.com" },
      { hostname: "admin.onlyeducation.co.in" },
      { hostname: "www.onlyeducation.in" },
      {
        protocol: "https",
        hostname:
          "only-education-strapi-media.s3.ap-south-1.amazonaws.com",
      },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "img.youtube.com" },
    ],
  },

  webpack(config, { isServer }) {
    if (!isServer) {
      config.optimization.splitChunks = {
        chunks: "all",

        maxInitialRequests: 10,

        minSize: 20000,

        maxSize: 180000,

        cacheGroups: {
          radix: {
            test: /[\\/]node_modules[\\/]@radix-ui[\\/]/,
            name: "radix",
            chunks: "async",
            priority: 20,
          },

          framerMotion: {
            test: /[\\/]node_modules[\\/]framer-motion[\\/]/,
            name: "framer-motion",
            chunks: "all",
            priority: 20,
          },

          reactQuery: {
            test: /[\\/]node_modules[\\/]@tanstack[\\/]/,
            name: "react-query",
            chunks: "async",
            priority: 20,
          },

          maps: {
            test: /[\\/]node_modules[\\/](react-simple-maps|d3-geo|d3-scale)[\\/]/,
            name: "maps",
            chunks: "async",
            priority: 30,
          },

          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: "vendor",
            chunks: "all",
            priority: 10,
          },
        },
      };
    }

    return config;
  },
};

export default nextConfig;

// import bundleAnalyzer from "@next/bundle-analyzer";

// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   eslint: { ignoreDuringBuilds: true },
//   transpilePackages: ["geist"],
//   images: {
//     remotePatterns: [
//       { hostname: "images.unsplash.com" },
//       { hostname: "media0.giphy.com" },
//       { hostname: "admin.onlyeducation.co.in" },
//       { hostname: "www.onlyeducation.in" },
//       { hostname: "only-education-strapi-media.s3.ap-south-1.amazonaws.com" },
//       { protocol: "https", hostname: "i.ytimg.com" },
//       { protocol: "https", hostname: "img.youtube.com" },
//     ],
//     deviceSizes: [640, 750, 828, 1080, 1200, 1920],
//     imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
//   },
// };

// const withBundleAnalyzer = NextBundleAnalyzer({
//   enabled: process.env.ANALYZE === "true",
//   openAnalyzer: true,
// });

// export default withBundleAnalyzer(nextConfig);
