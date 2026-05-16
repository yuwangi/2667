import express from 'express';
import cors from 'cors';
import { httpLogger, httpErrorLogger, logger } from './logger.js';
import authRouter from './routes/auth.js';
import booksRouter from './routes/books.js';
import reviewsRouter from './routes/reviews.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(httpLogger);

// 健康检查
app.get('/health', (req, res) => res.json({ status: 'ok', service: 'bookhub-backend', time: new Date().toISOString() }));

// 路由 (统一前缀 /api)
app.use('/api/auth', authRouter(express));
app.use('/api/books', booksRouter(express));
app.use('/api/reviews', reviewsRouter(express));

// 404
app.use((req, res) => res.status(404).json({ code: 404, message: '接口不存在' }));

// 错误日志与统一错误响应
app.use(httpErrorLogger);
app.use(errorHandler);

app.listen(PORT, () => {
  logger.info({ msg: '后端服务已启动', port: PORT });
});

