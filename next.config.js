/** @type {import('next').NextConfig} */
const nextConfig = {
   experimental: {
    optimizeCss: false, // disables lightningcss
  },
  images: {
    domains: ["res.cloudinary.com","picsum.photos", "i.pravatar.cc"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        port: "",
      },
    ],
  },
  //  env: {
  //   NEXT_PUBLIC_LINAR_YOUTUBE: process.env.NEXT_PUBLIC_LINAR_YOUTUBE,
  // },
};

module.exports = nextConfig;
