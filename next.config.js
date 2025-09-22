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
};

module.exports = nextConfig;
