/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    typedRoutes: true,
    serverActions: {
      allowedOrigins: ["https://agentic-bdb8918e.vercel.app"],
    },
  },
};

export default nextConfig;
