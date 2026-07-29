import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { prisma } from './config/db';
import documentRoutes from './routes/document.routes';
import labRoutes from './routes/lab.routes';

dotenv.config({ override: true });

const app: Express = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/documents', documentRoutes);
app.use('/api/labs', labRoutes);

app.get('/', (req: Request, res: Response) => {
  res.send('DocLab AI API is running...');
});

app.get('/api/test-models', async (req: Request, res: Response) => {
  try {
    const key = process.env.GEMINI_API_KEY?.trim();
    if (!key) return res.status(400).send("No key");
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`);
    const data = await response.json();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/health', async (req: Request, res: Response) => {
  try {
    // Veritabanı bağlantı testi
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({ status: 'ok', message: 'Database connection successful' });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Database connection failed', error });
  }
});

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});

// Global Hata Yakalayıcı (Örn: Multer File Too Large hatası)
app.use((err: any, req: Request, res: Response, next: express.NextFunction) => {
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ error: 'Yüklemeye çalıştığınız dosya boyutu çok yüksek. Maksimum 50MB yükleyebilirsiniz.' });
  }
  res.status(500).json({ error: 'Sunucuda beklenmeyen bir hata oluştu.', details: err.message });
});
