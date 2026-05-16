import { PrismaClient } from '@prisma/client';
import { authRequired } from '../middleware/auth.js';
import { z } from 'zod';
const prisma = new PrismaClient();

export default function booksRouter(express) {
  const router = express.Router();

  // 推荐列表（按评分与评论数综合排序，简化实现）
  router.get('/recommendations', async (req, res, next) => {
    try {
      const books = await prisma.book.findMany({
        include: { reviews: { select: { rating: true } } },
        take: 20,
        orderBy: { createdAt: 'desc' },
      });
      const mapped = books.map((b) => {
        const ratings = b.reviews.map((r) => r.rating);
        const avg = ratings.length ? ratings.reduce((a, c) => a + c, 0) / ratings.length : 0;
        return {
          id: b.id,
          title: b.title,
          author: b.author,
          coverUrl: b.coverUrl,
          description: b.description,
          tags: b.tags,
          rating: Number(avg.toFixed(1)),
          reviewsCount: ratings.length,
        };
      });
      return res.json({ code: 0, message: '获取成功', data: mapped });
    } catch (e) {
      next(e);
    }
  });

  // 搜索 + 列表
  router.get('/', async (req, res, next) => {
    try {
      const q = String(req.query.q || '').trim();
      const where = q
        ? {
            OR: [
              { title: { contains: q } },
              { author: { contains: q } },
              { description: { contains: q } },
            ],
          }
        : {};
      const list = await prisma.book.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        include: { reviews: { select: { rating: true } } },
        take: 50,
      });
      const data = list.map((b) => {
        const ratings = b.reviews.map((r) => r.rating);
        const avg = ratings.length ? ratings.reduce((a, c) => a + c, 0) / ratings.length : 0;
        return {
          id: b.id,
          title: b.title,
          author: b.author,
          coverUrl: b.coverUrl,
          description: b.description,
          tags: b.tags,
          rating: Number(avg.toFixed(1)),
          reviewsCount: ratings.length,
        };
      });
      return res.json({ code: 0, message: '获取成功', data });
    } catch (e) {
      next(e);
    }
  });

  // 详情
  router.get('/:id', async (req, res, next) => {
    try {
      const id = Number(req.params.id);
      const book = await prisma.book.findUnique({
        where: { id },
        include: { reviews: { include: { user: { select: { id: true, username: true } } }, orderBy: { createdAt: 'desc' } } },
      });
      if (!book) return res.status(404).json({ code: 404, message: '图书不存在' });
      return res.json({ code: 0, message: '获取成功', data: book });
    } catch (e) {
      next(e);
    }
  });

  // 新建图书（演示用途，要求登录）
  router.post('/', authRequired, async (req, res, next) => {
    try {
      const schema = z.object({
        title: z.string().min(1, '书名必填'),
        author: z.string().min(1, '作者必填'),
        coverUrl: z.string().url('封面需为有效 URL').optional().or(z.literal('')),
        description: z.string().min(5, '简介至少 5 个字'),
        tags: z.array(z.string()).optional(),
      });
      const body = schema.parse(req.body);
      const created = await prisma.book.create({
        data: {
          title: body.title,
          author: body.author,
          coverUrl: body.coverUrl || null,
          description: body.description,
          tags: body.tags || [],
        },
      });
      return res.json({ code: 0, message: '创建成功', data: created });
    } catch (e) {
      e.status = 400;
      next(e);
    }
  });

  return router;
}

