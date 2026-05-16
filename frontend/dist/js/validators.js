import { z } from 'https://esm.sh/zod@3.22.4';

export const RegisterSchema = z.object({
  username: z.string().min(3, '用户名至少 3 个字符').max(20, '用户名最多 20 个字符'),
  password: z.string().min(6, '密码至少 6 位'),
});

export const LoginSchema = RegisterSchema;

export const ReviewSchema = z.object({
  rating: z.number().min(1).max(5),
  content: z.string().min(5, '书评至少 5 个字'),
});
