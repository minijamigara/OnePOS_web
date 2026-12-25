import type { NextConfig } from "next";

// Pages use no request-time APIs, so Next.js prerenders them all (SSG).
const nextConfig: NextConfig = {};

export default nextConfig;
