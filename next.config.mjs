/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return ["/admin/:path*", "/track-case", "/reviews"].map(source => ({
      source, headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]
    }));
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  allowedDevOrigins: ['*.daytona.work'],
};

export default nextConfig;
