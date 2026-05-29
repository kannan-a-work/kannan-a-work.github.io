/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Produce a fully static site in ./out for GitHub Pages.
  output: "export",
  // GitHub Pages has no image optimization server.
  images: { unoptimized: true },
  // Emit /about/index.html instead of /about.html — friendlier static URLs.
  trailingSlash: true,
};

export default nextConfig;
