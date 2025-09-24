/** @type {import('next').NextConfig} */
const nextConfig = {
   experimental: {
    optimizeCss: false, // disables lightningcss
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        port: "",
      },
    ],
  },
   env: {
    LINAR_YOUTUBE: process.env.LINAR_API_KEY,
  },
};

module.exports = nextConfig;
