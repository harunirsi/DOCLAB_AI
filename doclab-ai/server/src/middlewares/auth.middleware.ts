import { RequireAuthProp, StrictAuthProp } from '@clerk/clerk-sdk-node';
import { Request, Response, NextFunction } from 'express';

// Express Request nesnesini Clerk auth objesi ile genişletiyoruz
export interface AuthenticatedRequest extends Request {
  auth: StrictAuthProp['auth'];
}

// @clerk/clerk-sdk-node'un sağladığı RequireAuthProp vb. tipleri Express'e entegre edebiliriz
// Ancak en basiti Clerk'in kendi ClerkExpressRequireAuth() middleware'ini kullanmaktır.
import { ClerkExpressRequireAuth } from '@clerk/clerk-sdk-node';

export const requireAuth = ClerkExpressRequireAuth({
  // İsteğe bağlı olarak yetkilendirme hatası olduğunda dönülecek özel hata yakalayıcı
  onError: (err, req, res: Response) => {
    res.status(401).json({ error: 'Unauthenticated', details: err.message });
  }
});
