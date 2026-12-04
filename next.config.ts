import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/web-hosting", destination: "/hosting/web-hosting", permanent: true },
      { source: "/wordpress-hosting", destination: "/hosting/wordpress-hosting", permanent: true },
      { source: "/email-hosting", destination: "/hosting/email-hosting", permanent: true },
    ];
  },
};

export default nextConfig;
