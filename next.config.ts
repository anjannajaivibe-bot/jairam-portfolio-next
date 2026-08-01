import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/about-aspiring-data-scientist-in-hyderabad/",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
