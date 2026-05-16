import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { LoginSchema, RegisterSchema, parse } from '../utils/validators.js';

const prisma = new PrismaClient();

export default function authRouter(express) {
  const router = express.Router();

  // 用户注册
  router.post('/register', async (req, res, next) => {
    try {
      const body = parse(RegisterSchema, req.body);
      const exists = await prisma.user.findUnique({ where: { username: body.username } });
      if (exists) {
        return res.status(409).json({ code: 409, message: '用户名已被占用' });
      }
      const hash = bcrypt.hashSync(body.password, 10);
      const user = await prisma.user.create({
        data: { username: body.username, passwordHash: hash },
        select: { id: true, username: true, createdAt: true },
      });
      return res.json({ code: 0, message: '注册成功', data: user });
    } catch (e) {
      next(e);
    }
  });

  // 用户登录
  router.post('/login', async (req, res, next) => {
    try {
      const body = parse(LoginSchema, req.body);
      const user = await prisma.user.findUnique({ where: { username: body.username } });
      if (!user) {
        return res.status(400).json({ code: 400, message: '用户名或密码错误' });
      }
      const ok = bcrypt.compareSync(body.password, user.passwordHash);
      if (!ok) {
        return res.status(400).json({ code: 400, message: '用户名或密码错误' });
      }
      const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET || 'dev-secret', {
        expiresIn: '7d',
      });
      return res.json({
        code: 0,
        message: '登录成功',
        data: { token, user: { id: user.id, username: user.username } },
      });
    } catch (e) {
      next(e);
    }
  });

  return router;
}

