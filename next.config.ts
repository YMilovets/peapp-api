import withPayload from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  agentRules: false,
  reactCompiler: true,
  experimental: { serverActions: { bodySizeLimit: "5mb" } },
};

export default withPayload(nextConfig);
