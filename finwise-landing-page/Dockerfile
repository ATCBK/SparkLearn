# 官网（finwise-landing-page）Docker 镜像，供 Render Web Service 构建部署使用
# 使用 Next.js standalone 输出，镜像内仅保留运行所需的最小依赖
FROM node:20-bookworm-slim AS base
ENV NEXT_TELEMETRY_DISABLED=1

# 安装依赖
FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --registry=https://registry.npmmirror.com

# 构建生产产物
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# 运行镜像
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production \
    HOSTNAME=0.0.0.0 \
    PORT=3000

RUN groupadd --gid 1001 nodejs \
    && useradd --uid 1001 --gid nodejs --shell /bin/bash --create-home nextjs

# standalone 目录已包含最小 node_modules 和 server.js
# public 与 .next/static 需要按 Next.js 要求单独复制到 standalone 根目录
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

# Render 会通过环境变量 PORT 指定对外监听端口，standalone server.js 默认读取 process.env.PORT
EXPOSE 3000

CMD ["node", "server.js"]
