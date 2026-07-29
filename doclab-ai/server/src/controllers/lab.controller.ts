import { Request, Response } from 'express';
import { prisma } from '../config/db';
import { generateLabFromText } from '../services/ai.service';
import fs from 'fs';
import path from 'path';

/**
 * Verilen doküman ID'si için AI motorunu tetikler ve oluşturulan Lab'i veritabanına kaydeder.
 * (POST /api/labs/generate/:documentId)
 */
export const generateLab = async (req: Request, res: Response): Promise<void> => {
  try {
    const { documentId } = req.params;

    // Dokümanı bul
    const document = await prisma.document.findUnique({
      where: { id: documentId }
    });

    if (!document) {
      res.status(404).json({ error: 'Doküman bulunamadı.' });
      return;
    }

    if (!document.rawText) {
      res.status(400).json({ error: 'Dokümanın metni (RawText) bulunamadı.' });
      return;
    }

    // AI servisinden Lab üretmesini iste (Ayarları ileterek)
    const settings = req.body || {};
    const generatedData = await generateLabFromText(document.rawText, settings);

    // Prisma Transaction kullanarak Lab ve sorularını aynı anda (ilişkisel) veritabanına kaydet
    const createdLab = await prisma.lab.create({
      data: {
        documentId: document.id,
        title: generatedData.title,
        summary: generatedData.summary,
        questions: {
          create: generatedData.questions.map(q => ({
            type: q.type,
            questionText: q.questionText,
            options: q.options ? JSON.stringify(q.options) : null,
            correctAnswer: q.correctAnswer,
            explanation: q.explanation,
            initialCode: q.initialCode,
            orderIndex: q.orderIndex
          }))
        }
      },
      include: {
        questions: true // Response'da soruları da geri dönmek için
      }
    });

    res.status(201).json({
      message: 'Lab başarıyla oluşturuldu.',
      lab: createdLab
    });
  } catch (error: any) {
    console.error('Lab Generation Error:', error);
    try {
       fs.appendFileSync(path.join(__dirname, '../../error.log'), new Date().toISOString() + ' - LAB ERROR: ' + (error.stack || error.message) + '\n');
    } catch(e) {}
    res.status(500).json({ 
      error: `Lab üretimi başarısız: ${error.message}` 
    });
  }
};

/**
 * ID'si verilen Lab'ı sorularıyla birlikte getirir.
 * (GET /api/labs/:id)
 */
export const getLabById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const lab = await prisma.lab.findUnique({
      where: { id },
      include: {
        questions: {
          orderBy: { orderIndex: 'asc' }
        }
      }
    });

    if (!lab) {
      res.status(404).json({ error: 'Sınav bulunamadı.' });
      return;
    }

    // SQL Server string döndüğü için Frontend'in beklediği JSON nesnesine parse ediyoruz
    const mappedLab = {
      ...lab,
      questions: lab.questions.map(q => ({
        ...q,
        options: q.options ? JSON.parse(q.options as string) : null
      }))
    };

    res.status(200).json(mappedLab);
  } catch (error: any) {
    res.status(500).json({ 
      error: 'Lab getirilirken hata oluştu.', 
      details: error.message 
    });
  }
};

import { chatWithCopilot } from '../services/ai.service';

export const chatCopilot = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params; // labId
    const { questionId, userMessage, chatHistory } = req.body;

    if (!questionId || !userMessage) {
      res.status(400).json({ error: 'questionId ve userMessage zorunludur.' });
      return;
    }

    // Soruyu bul
    const question = await prisma.question.findUnique({
      where: { id: questionId }
    });

    if (!question) {
      res.status(404).json({ error: 'Soru bulunamadı.' });
      return;
    }

    // AI ile konuş
    const aiResponse = await chatWithCopilot(question, userMessage, chatHistory);

    res.status(200).json({
      reply: aiResponse
    });
  } catch (error: any) {
    console.error('Chat Copilot Error:', error);
    res.status(500).json({
      error: 'Yapay zeka ile iletişim kurulurken bir hata oluştu.',
      details: error.message
    });
  }
};

import { AuthenticatedRequest } from '../middlewares/auth.middleware';

export const saveLabProgress = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params; // labId
    const { score } = req.body;

    const authReq = req as unknown as AuthenticatedRequest;
    const userId = authReq.auth?.userId;

    if (!userId) {
      res.status(401).json({ error: 'Oturum açılmamış.' });
      return;
    }

    if (score === undefined || score === null) {
      res.status(400).json({ error: 'Score zorunludur.' });
      return;
    }

    // Upsert user progress
    const existingProgress = await prisma.userProgress.findFirst({
      where: { userId, labId: id }
    });

    if (existingProgress) {
      await prisma.userProgress.update({
        where: { id: existingProgress.id },
        data: { score: Number(score), completedAt: new Date() }
      });
    } else {
      await prisma.userProgress.create({
        data: {
          userId,
          labId: id,
          score: Number(score),
          completedAt: new Date()
        }
      });
    }

    res.status(200).json({ message: 'Progress başarıyla kaydedildi.' });
  } catch (error: any) {
    console.error('Save Progress Error:', error);
    res.status(500).json({ error: 'Skor kaydedilirken hata oluştu.', details: error.message });
  }
};

