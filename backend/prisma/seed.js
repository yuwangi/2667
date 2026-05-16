/**
 * 中文演示数据初始填充（Seeding）
 * - 确保 QA 启动后即可看到内容
 * - 避免中文乱码：数据库以 utf8mb4 运行
 */
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminName = 'admin';
  const exist = await prisma.user.findUnique({ where: { username: adminName } });
  if (!exist) {
    const hash = bcrypt.hashSync('123456', 10);
    await prisma.user.create({
      data: { username: adminName, passwordHash: hash },
    });
    console.log('[Seed] 创建管理员账户: admin / 123456');
  }

  const booksCount = await prisma.book.count();
  if (booksCount === 0) {
    const books = await prisma.$transaction([
      prisma.book.create({
        data: {
          title: '三体',
          author: '刘慈欣',
          coverUrl: 'https://img1.baidu.com/it/u=3819431605,3407531294&fm=253&app=138&f=JPEG?w=500&h=620',
          description: '硬科幻巅峰之作，描绘人类文明与宇宙文明的碰撞与博弈。',
          tags: ['科幻', '国产', '经典'],
        },
      }),
      prisma.book.create({
        data: {
          title: '解忧杂货店',
          author: '东野圭吾',
          coverUrl: 'https://img1.baidu.com/it/u=674306536,2489601482&fm=253&app=138&f=JPEG?w=800&h=1079',
          description: '一封信，一份温暖，一段治愈心灵的旅程。',
          tags: ['治愈', '日本文学'],
        },
      }),
      prisma.book.create({
        data: {
          title: '小王子',
          author: '圣埃克苏佩里',
          coverUrl: 'https://img2.baidu.com/it/u=2033542770,202433955&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=506',
          description: '写给大人的童话，关于爱、孤独与成长。',
          tags: ['童话', '哲思', '经典'],
        },
      }),
    ]);

    const admin = await prisma.user.findUnique({ where: { username: adminName } });
    await prisma.review.createMany({
      data: [
        { bookId: books[0].id, userId: admin.id, rating: 5, content: '尺度宏大，设定炸裂，读完久久不能平静。' },
        { bookId: books[1].id, userId: admin.id, rating: 4, content: '温柔且有力量，适合夜晚阅读的一本书。' },
        { bookId: books[2].id, userId: admin.id, rating: 5, content: '每个成年人心中都住着一个小王子。' },
      ],
    });
    console.log('[Seed] 已生成演示图书与书评');
  }
}

main()
  .catch((e) => {
    console.error('[Seed] 失败', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

