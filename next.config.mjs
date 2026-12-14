import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.amazonaws.com" },
      { protocol: "https", hostname: "**.cloudinary.com" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  // The guides list now lives in the repository page; keep shared links working.
  async redirects() {
    return [{ source: "/bridge/best-practices", destination: "/bridge/repository", permanent: false }];
  },
  experimental: {
    serverComponentsExternalPackages: ["bcryptjs"],
  },
};

export default withNextIntl(nextConfig);
