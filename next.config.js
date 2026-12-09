/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // 现代格式优先：AVIF > WebP，显著减小传输体积
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      // 产品图片（Supabase 存储）
      {
        protocol: 'https',
        hostname: 'yvyzthggbavfpdgkrrlb.supabase.co',
      },
      // 页面背景图（Unsplash）
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
    // 断点尺寸：覆盖常见视口，避免生成多余尺寸
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // 静态资源图片长缓存（内容变更时 Next.js 会自动更新 URL 哈希）
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  // 生产环境压缩与打包优化
  compress: true,
  poweredByHeader: false,
};

module.exports = nextConfig;