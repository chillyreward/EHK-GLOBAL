/** @type {import('next').NextConfig} */
const nextConfig = {
  // Plain HTML/CSS/JS in ./out. Upload it to any web server.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
