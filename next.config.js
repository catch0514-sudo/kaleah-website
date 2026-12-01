/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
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
  },
};

module.exports = nextConfig;
