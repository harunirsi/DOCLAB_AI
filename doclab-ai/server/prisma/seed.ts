import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding veritabanı...');

  // 1. Örnek Kullanıcı Oluştur
  const user = await prisma.user.upsert({
    where: { email: 'demo@doclab.ai' },
    update: {},
    create: {
      id: 'demo_user_123',
      email: 'demo@doclab.ai',
      fullName: 'Demo Kullanıcı',
    },
  });
  console.log(`Kullanıcı oluşturuldu: ${user.fullName}`);

  // 2. Örnek Doküman Oluştur
  const document = await prisma.document.create({
    data: {
      userId: user.id,
      title: 'React ve Next.js Temelleri.pdf',
      fileUrl: 'memory://react-next-temelleri.pdf',
      rawText: 'React bir UI kütüphanesidir. Next.js ise React tabanlı bir frameworktür...',
      status: 'READY'
    }
  });
  console.log(`Doküman oluşturuldu: ${document.title}`);

  // 3. Örnek Lab ve Soruları Oluştur
  const lab = await prisma.lab.create({
    data: {
      documentId: document.id,
      title: 'React ve Next.js Temelleri Sınavı',
      summary: 'Bu sınav React ve Next.js temel kavramlarını ölçer.',
      questions: {
        create: [
          {
            type: 'MULTIPLE_CHOICE',
            questionText: 'React ile Next.js arasındaki temel fark nedir?',
            options: JSON.stringify([
              'React backend, Next.js frontend içindir.',
              'React bir kütüphane, Next.js bir frameworktür.',
              'İkisi de aynı şeydir.',
              'Next.js sadece mobil uygulamalar içindir.'
            ]),
            correctAnswer: 'React bir kütüphane, Next.js bir frameworktür.',
            explanation: 'React sadece arayüz geliştirme kütüphanesiyken, Next.js SSR ve Routing gibi özellikleri barındıran tam bir frameworktür.',
            orderIndex: 1
          },
          {
            type: 'CODE_SNIPPET',
            questionText: 'Aşağıdaki React bileşenindeki state güncelleme hatasını düzeltin.',
            initialCode: `function Counter() {
  let count = 0;
  return <button onClick={() => count++}>{count}</button>;
}`,
            correctAnswer: `import { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}`,
            explanation: 'React\'te bileşenlerin yeniden render olabilmesi için normal değişkenler yerine useState kancası kullanılmalıdır.',
            orderIndex: 2
          }
        ]
      }
    }
  });
  console.log(`Lab oluşturuldu: ${lab.title} (${lab.id})`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
