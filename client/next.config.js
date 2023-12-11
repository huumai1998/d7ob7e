/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "firebasestorage.googleapis.com",
      "pisces.bbystatic.com",
      "i.ytimg.com",
    ],
  },
};

module.exports = nextConfig;
