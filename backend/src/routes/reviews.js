import { PrismaClient } from '@prisma/client';
import { authRequired } from '../middleware/auth.js';
import { ReviewCreateSchema, parse } from '../utils/validators.js';

const prisma = new PrismaClient();

export default function reviewsRouter(express) {
  const router = express.Router();

  // 创建书评
  router.post('/:bookId', authRequired, async (req, res, next) => {
    try {
      const bookId = Number(req.params.bookId);
      const body = parse(ReviewCreateSchema, {
        rating: Number(req.body.rating),
        content: req.body.content,
      });
      const book = await prisma.book.findUnique({ where: { id: bookId } });
      if (!book) return res.status(404).json({ code: 404, message: '图书不存在' });

      const created = await prisma.review.create({
        data: {
          rating: body.rating,
          content: body.content,
          bookId,
          userId: req.user.id,
        },
      });
      return res.json({ code: 0, message: '发布成功', data: created });
    } catch (e) {
      next(e);
    }
  });

  // 删除书评（仅作者可删）
  router.delete('/:reviewId', authRequired, async (req, res, next) => {
    try {
      const id = Number(req.params.reviewId);
      const review = await prisma.review.findUnique({ where: { id } });
      if (!review) return res.status(404).json({ code: 404, message: '书评不存在' });
      if (review.userId !== req.user.id) {
        return res.status(403).json({ code: 403, message: '无权删除他人的书评' });
      }
      await prisma.review.delete({ where: { id } });
      return res.json({ code: 0, message: '已删除' });
    } catch (e) {
      next(e);
    }
  });

  // 我的书评
  router.get('/me/list', authRequired, async (req, res, next) => {
    try {
      const list = await prisma.review.findMany({
        where: { userId: req.user.id },
        orderBy: { createdAt: 'desc' },
        include: {
          book: { select: { id: true, title: true, author: true } },
        },
      });
      return res.json({ code: 0, message: '获取成功', data: list });
    } catch (e) {
      next(e);
    }
  });

  return router;
}

