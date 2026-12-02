import type { NextConfig } from 'next'

const config: NextConfig = {
  agentRules: false,
  devIndicators: false,
  images: {
    formats: ['image/webp'],
    deviceSizes: [360, 480, 640, 768, 960, 1200, 1440, 1920],
  },
}

export default config
