/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // All demo imagery is bundled locally in /public/images, so no remote
    // patterns are required. Representative photography only.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
