import { Router } from 'express';
import multer from 'multer';
import { uploadDocument, getUserHistory, uploadTextDocument, uploadUrlDocument } from '../controllers/document.controller';
import { requireAuth } from '../middlewares/auth.middleware';

const router = Router();

// Dosyaları bellekte (memory) tutmak için multer ayarı. Maksimum 50MB.
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB limit
});

// GET /api/documents/history
// Kullanıcının geçmişini getir
router.get('/history', requireAuth, getUserHistory);

// POST /api/documents/upload
// 'file' anahtarı ile gelen tekil dosyayı kabul et
router.post('/upload', requireAuth, upload.single('file'), uploadDocument);

router.post('/upload-text', requireAuth, uploadTextDocument);
router.post('/upload-url', requireAuth, uploadUrlDocument);

export default router;
