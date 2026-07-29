"use client";

import { useEffect, useState } from 'react';
import { useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { fetchUserHistory } from '../../services/api';
import { Document } from '../../types';
import { FileText, Clock, PlayCircle, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

// API'den dönen veride document içinde labs dizisi var
type HistoryDocument = Document & {
  labs: Array<{
    id: string;
    title: string;
    createdAt: string;
    userProgress?: Array<{ score: number }>;
  }>;
};

export default function HistoryPage() {
  const { getToken, isLoaded, isSignedIn } = useAuth();
  const router = useRouter();
  
  const [documents, setDocuments] = useState<HistoryDocument[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      router.push('/');
      return;
    }

    if (isLoaded && isSignedIn) {
      loadHistory();
    }
  }, [isLoaded, isSignedIn]);

  const loadHistory = async () => {
    try {
      const token = await getToken();
      if (!token) return;
      
      const data = await fetchUserHistory(token);
      setDocuments(data as HistoryDocument[]);
    } catch (error) {
      console.error(error);
      toast.error('Geçmiş yüklenirken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  if (!isLoaded || loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <Loader2 className="h-10 w-10 text-blue-600 animate-spin mb-4" />
        <p className="text-slate-500 font-medium">Geçmişiniz yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Geçmiş Lab'lerim</h1>
            <p className="text-slate-500 mt-2">Daha önce yüklediğiniz dokümanlar ve çözdüğünüz sınavlar.</p>
          </div>
        </div>

        {documents.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-sm border border-slate-200/80 p-12 text-center">
            <FileText className="h-16 w-16 text-indigo-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2 text-slate-800">Henüz sınav oluşturmadınız.</h3>
            <p className="text-slate-500 mb-6">Ana sayfaya dönüp ilk dosyanızı yükleyin ve öğrenmeye başlayın.</p>
            <Link href="/dashboard" className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all duration-300 shadow-md inline-block">
              Yeni Sınav Oluştur
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {documents.map((doc) => (
              <div key={doc.id} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200/80 overflow-hidden">
                <div className="bg-slate-50/50 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-indigo-100 p-2.5 rounded-xl text-indigo-600 shadow-sm">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800">{doc.title}</h3>
                      <p className="text-xs font-semibold text-slate-500 flex items-center gap-1 mt-1">
                        <Clock size={12} /> {new Date(doc.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  {doc.labs && doc.labs.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {doc.labs.map(lab => {
                        const scoreStr = lab.userProgress && lab.userProgress.length > 0 ? lab.userProgress[0].score : null;
                        const scoreColor = scoreStr ? (scoreStr >= 70 ? 'text-emerald-600 bg-emerald-50' : 'text-amber-600 bg-amber-50') : 'text-slate-500 bg-slate-100';
                        return (
                          <div key={lab.id} className="border border-slate-200/80 rounded-xl p-5 flex flex-col justify-between hover:border-indigo-300 hover:shadow-md transition-all duration-300 bg-white">
                            <div>
                              <h4 className="font-bold text-slate-900 mb-1">{lab.title}</h4>
                              <p className="text-xs font-medium text-slate-500 mb-4">{new Date(lab.createdAt).toLocaleDateString()}</p>
                            </div>
                            
                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                              <span className={`text-xs font-bold px-3 py-1 rounded-md ${scoreColor}`}>
                                {scoreStr ? `Skor: %${scoreStr}` : 'Çözülmedi'}
                              </span>
                              <Link href={`/labs/${lab.id}`} className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-md shadow-indigo-500/20 rounded-xl px-4 py-2 flex items-center gap-1 font-bold text-sm hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300">
                                <PlayCircle size={16} /> {scoreStr ? 'Tekrar Çöz' : 'Başla'}
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500 italic">Bu doküman için henüz bir Lab üretilmemiş.</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
