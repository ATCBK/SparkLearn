/** @type {import('next').NextConfig} */
const isDocker = process.env.DOCKER_BUILD === '1';

// 默认使用静态导出（out 目录，适配 Render Static Site 免费托管、免绑卡、无休眠）；
// Docker 构建时通过 DOCKER_BUILD=1 切换为 standalone 输出。
const nextConfig = isDocker
  ? { output: 'standalone' }
  : {
      output: 'export',
      images: { unoptimized: true },
    };

export default nextConfig;
