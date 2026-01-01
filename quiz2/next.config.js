/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['i.postimg.cc', 'images.unsplash.com'],
    unoptimized: true
  }
}

module.exports = nextConfig

