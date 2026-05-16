import { z } from 'zod';

export const RegisterSchema = z.object({
  username: z.string().min(3, '用户名至少 3 个字符').max(20, '用户名最多 20 个字符'),
  password: z
    .string()
    .min(6, '密码至少 6 位')
    .regex(/^[\w!@#$%^&*()-+=]+$/, '密码只能包含字母数字与常见符号'),
});

export const LoginSchema = RegisterSchema;

export const ReviewCreateSchema = z.object({
  rating: z.number().int().min(1, '评分至少 1 分').max(5, '评分最多 5 分'),
  content: z.string().min(5, '书评至少 5 个字').max(1000, '书评过长'),
});

export function parse(schema, data) {
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    const msg = parsed.error.issues?.[0]?.message || '参数校验失败';
    const error = new Error(msg);
    error.status = 400;
    throw error;
  }
  return parsed.data;
}

