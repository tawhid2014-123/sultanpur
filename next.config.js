/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // App Router is stable in Next.js 14 - keep this for future features
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sultanpur-api.onrender.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",       // Cloudinary CDN
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
      },
    ],
    formats: ["image/avif", "image/webp"],   // Modern formats for faster loading
  },

  // Bengali font optimization
  optimizeFonts: true,

  // Redirect /admin to Django admin (if using same domain proxy)
  async redirects() {
    return [
      {
        source:      "/django-admin",
        destination: `${process.env.NEXT_PUBLIC_API_URL?.replace("/api/v1", "")}/admin/`,
        permanent:   false,
      },
    ];
  },

  // Cache API responses at the edge
  async headers() {
    return [
      {
        source: "/api/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, s-maxage=60, stale-while-revalidate=300" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
