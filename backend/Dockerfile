FROM node:20-slim AS base
WORKDIR /app

# 使用淘宝 npm 源加速
RUN npm config set registry https://registry.npmmirror.com

# 预拷贝依赖文件并安装
COPY package*.json ./
RUN npm ci --ignore-scripts || npm install --ignore-scripts

# 安装运行期所需工具：OpenSSL（Prisma 依赖）与 mysql 客户端（健康检查）
RUN apt-get update && apt-get install -y --no-install-recommends openssl default-mysql-client && rm -rf /var/lib/apt/lists/*

# 拷贝源代码
COPY . .

# Prisma 客户端生成
RUN npx prisma generate

EXPOSE 3000

# 入口脚本：等待数据库 -> 推送 schema -> 执行种子 -> 启动服务
CMD ["sh", "-lc", "chmod +x docker-entrypoint.sh && ./docker-entrypoint.sh"]
