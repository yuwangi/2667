# 书海 · 图书推荐与书评分享网站

## 🛠 技术栈
- Frontend: 纯 HTML + 原生 JS + Tailwind CSS（Nginx 托管，UI 使用自定义组件与过渡动画）
- Backend: Node.js (Express) + Prisma ORM + Winston 日志
- Database: MySQL 8（utf8mb4/utf8mb4_unicode_ci，持久化 Volume）

## 🚀 启动指南 (How to Run)
1. 确保本机已安装并启动 Docker Desktop。
2. 在项目根目录执行：`docker compose up --build`（首次会拉取镜像并构建）。
3. 等待日志中出现“后端服务已启动”、“已生成演示图书与书评”等信息后，用浏览器访问前端地址。

> 端口规则：按文件夹后 3 位（2667 → 667）约定映射：前端 `3667`，后端 `8667`，数据库 `2667`（避免端口超过 65535）。

## 🔗 服务地址 (Services)
- Frontend: http://localhost:3667
- Backend API: http://localhost:8667/api
- Backend Health: http://localhost:8667/health
- Database: localhost:2667 (user: root / pass: root / db: bookhub)

## 🧪 测试账号
- 管理员: admin / 123456（已预置中文图书与书评演示数据）

---

## 🐳 Docker 镜像源配置 (Docker Registry Configuration)

本项目使用官方基础镜像并在容器内设置 npm 淘宝源以加速构建：

### 后端（`backend/Dockerfile`）
- 基础镜像：`node:20-slim`
- 依赖安装：`npm ci`（若锁文件缺失将回退 `npm install`）
- 运行入口：`docker-entrypoint.sh`（等待 MySQL → `prisma db push` → 种子数据 → 启动服务）

### 前端（`frontend/Dockerfile`）
- 构建镜像：`node:20-alpine`（Tailwind CLI 产物）
- 运行镜像：`nginx:alpine`（内置反向代理 `/api` → `backend:3000`）

### 数据库（`docker-compose.yml`）
- 镜像：`mysql:8.0`，统一字符集/排序规则：`utf8mb4` / `utf8mb4_unicode_ci`
- 数据持久化：`db_data_2667` 卷

> 说明：前端容器通过服务名 `backend` 访问后端（严禁写死 localhost）；后端通过服务名 `db` 访问数据库。

