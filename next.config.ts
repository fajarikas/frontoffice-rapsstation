import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "hub.rapspoint.com",
      "i.ibb.co",
      "api.midtrans.com",
      "api.taktak.id",
      "https://stg-be.rapsstation.com",
    ],
    // remotePatterns: [
    //   {
    //     protocol: "http",
    //     hostname: "hub.rapspoint.com",
    //     pathname: "/**",
    //   },
    // ],
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://hub.rapspoint.com/api/:path*",
      },
    ];
  },
  webpack: (config) => {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });
    return config;
  },
};

export default nextConfig;
