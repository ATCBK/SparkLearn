/** @type {import('next').NextConfig} */
const nextConfig = {
  // 生成自包含的 standalone 产物（.next/standalone/server.js），供 Render 等容器平台直接运行
  output: 'standalone',
};

export default nextConfig;
