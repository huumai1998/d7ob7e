/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: "",
  images: {
    domains: [
      "firebasestorage.googleapis.com",
      "pisces.bbystatic.com",
      "i.ytimg.com",
      "lh3.googleusercontent.com",
    ],
  },
};

module.exports = nextConfig;
