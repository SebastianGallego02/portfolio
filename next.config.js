/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site, deployed to Netlify from the `out/` folder.
  output: "export",
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
