/** @type {import('next').NextConfig} */
const nextConfig = { reactStrictMode: true,
  // Studio posts are read from disk, including when pages refresh on the server.
  outputFileTracingIncludes: { "/": ["./content/**/*"], "/news": ["./content/**/*"] },
};
export default nextConfig;
