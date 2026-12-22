/** @type {import('next').NextConfig} */
const path = require('path')

const nextConfig = {
  reactStrictMode: true,
  // The LoopBot web daily is a static build (from the LoopBot repo's `npm run build:web`) in
  // public/loopbot/daily/. Serve its page at the short address people share.
  async rewrites() {
    return [{ source: '/loopbot/daily', destination: '/loopbot/daily/index.html' }]
  },
  sassOptions: {
    includePaths: [path.join(__dirname, 'styles')],
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'img.shields.io', pathname: '/**' },
      { protocol: 'https', hostname: 'github.com', pathname: '/**' },
    ],
  },
}

module.exports = nextConfig
