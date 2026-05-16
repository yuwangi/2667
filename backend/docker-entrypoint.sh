#!/usr/bin/env sh
set -e

echo "[启动] 等待 MySQL 可用..."
until mysqladmin ping -h "${DB_HOST:-db}" -proot --silent; do
  sleep 2
done
echo "[启动] MySQL 已就绪"

echo "[启动] 同步 Prisma Schema -> 数据库"
npx prisma db push --accept-data-loss

echo "[启动] 执行中文演示数据种子"
npm run seed || true

echo "[启动] 启动后端服务"
node src/index.js
