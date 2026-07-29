import { Request, Response } from 'express';
import { prisma } from '../config/db';
import { extractTextFromPdf } from '../services/pdf.service';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';

/**
 * Yüklenen PDF dosyasını alır, metnini çıkarır ve veritabanına kaydeder.
 * (POST /api/documents/upload)
 */
export const uploadDocument = async (req: Request, res: Response): Promise<void> => {
  try {
    const file = req.file;
    if (!file) {
      res.status(400).json({ error: 'PDF dosyası yüklenmedi.' });
      return;
    }

    console.log('Upload Details - File Size:', file.size, 'Mimetype:', file.mimetype, 'Buffer Length:', file.buffer?.length);

    // PDF'den metni çıkar
    let rawText = '';
    try {
      rawText = await extractTextFromPdf(file.buffer);
    } catch (pdfError: any) {
      console.error('PDF Parse Error:', pdfError);
      res.status(400).json({ 
        error: `Sunucu dosyayı aldı ancak okuyamadı. (Boyut: ${file.size} bytes, Tip: ${file.mimetype}). Dosya gerçekten bir PDF mi veya bozuk olabilir mi? Hata detayı: ${pdfError.message}` 
      });
      return;
    }

    // auth.middleware'den gelen userId (Clerk user ID)
    // TypeScript cast için Request'i AuthenticatedRequest olarak kabul edeceğiz veya any kullanacağız
    // Burada AuthenticatedRequest olarak cast ediyoruz:
    const authReq = req as unknown as AuthenticatedRequest;
    const userId = authReq.auth?.userId;

    if (!userId) {
      res.status(401).json({ error: 'Oturum açılmamış.' });
      return;
    }

    // Kullanıcıyı veritabanında ara, yoksa oluştur
    // (Gerçek sistemde Clerk Webhook ile senkronize edilebilir)
    let user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      user = await prisma.user.create({
        data: {
          id: userId,
          email: `${userId}@doclab.ai`, // Clerk'ten email almak için webhook gerekir, şimdilik dummy
          fullName: 'SaaS Kullanıcısı'
        }
      });
    }

    // Dokümanı veritabanına kaydet
    const document = await prisma.document.create({
      data: {
        userId: user.id,
        title: file.originalname,
        fileUrl: 'memory://' + file.originalname, // Gerçek senaryoda S3 veya Cloudinary URL'si gelir
        rawText: rawText,
        status: 'READY',
      }
    });

    res.status(201).json({
      message: 'Doküman başarıyla yüklendi ve işlendi.',
      document
    });
  } catch (error: any) {
    console.error('Upload Error:', error);
    res.status(500).json({ 
      error: 'Doküman yüklenirken hata oluştu.', 
      details: error.message 
    });
  }
};

export const uploadTextDocument = async (req: Request, res: Response): Promise<void> => {
  try {
    const { text, title } = req.body;
    if (!text) {
      res.status(400).json({ error: 'Metin bulunamadı.' });
      return;
    }

    const authReq = req as unknown as AuthenticatedRequest;
    const userId = authReq.auth?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Oturum açılmamış.' });
      return;
    }

    let user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      user = await prisma.user.create({ data: { id: userId, email: `${userId}@doclab.ai`, fullName: 'SaaS Kullanıcısı' } });
    }

    const document = await prisma.document.create({
      data: {
        userId: user.id,
        title: title || 'Metin Notu',
        fileUrl: 'text://not',
        rawText: text,
        status: 'READY',
      }
    });

    res.status(201).json({ message: 'Metin başarıyla yüklendi.', document });
  } catch (error: any) {
    res.status(500).json({ error: 'Metin yüklenirken hata oluştu.', details: error.message });
  }
};

export const uploadUrlDocument = async (req: Request, res: Response): Promise<void> => {
  try {
    const { url } = req.body;
    if (!url) {
      res.status(400).json({ error: 'URL bulunamadı.' });
      return;
    }

    const authReq = req as unknown as AuthenticatedRequest;
    const userId = authReq.auth?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Oturum açılmamış.' });
      return;
    }

    // Fetch URL and strip HTML tags (basic extraction)
    const urlRes = await fetch(url);
    if (!urlRes.ok) throw new Error('Web sayfası alınamadı.');
    let html = await urlRes.text();
    // Basic regex to strip script/style tags and then all HTML tags
    let text = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, ' ')
                   .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, ' ')
                   .replace(/<[^>]+>/g, ' ')
                   .replace(/\s+/g, ' ').trim();

    let user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      user = await prisma.user.create({ data: { id: userId, email: `${userId}@doclab.ai`, fullName: 'SaaS Kullanıcısı' } });
    }

    const document = await prisma.document.create({
      data: {
        userId: user.id,
        title: url,
        fileUrl: url,
        rawText: text.substring(0, 100000), // limit text length
        status: 'READY',
      }
    });

    res.status(201).json({ message: 'URL başarıyla işlendi.', document });
  } catch (error: any) {
    res.status(500).json({ error: 'URL işlenirken hata oluştu.', details: error.message });
  }
};

/**
 * Kullanıcının geçmişte yüklediği dokümanları ve sınavları (Labs) getirir.
 * (GET /api/documents/history)
 */
export const getUserHistory = async (req: Request, res: Response): Promise<void> => {
  try {
    const authReq = req as unknown as AuthenticatedRequest;
    const userId = authReq.auth?.userId;

    if (!userId) {
      res.status(401).json({ error: 'Oturum açılmamış.' });
      return;
    }

    const documents = await prisma.document.findMany({
      where: { userId },
      select: {
        id: true,
        userId: true,
        title: true,
        fileUrl: true,
        status: true,
        createdAt: true,
        labs: {
          include: {
            userProgress: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.status(200).json(documents);
  } catch (error: any) {
    res.status(500).json({ error: 'Geçmiş alınırken hata oluştu.', details: error.message });
  }
};
