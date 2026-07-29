import { PrismaClient } from '@prisma/client';

// Global nesnesine prisma ekleyerek geliştirme ortamında 
// sıcak yenilemelerde (hot reload) çoklu PrismaClient instance'ı oluşmasını engelliyoruz.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
