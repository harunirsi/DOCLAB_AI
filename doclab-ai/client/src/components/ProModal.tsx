'use client';
import { usePro } from '../context/ProContext';
import { X, Check, Zap, Sparkles } from 'lucide-react';
import Script from 'next/script';
import toast from 'react-hot-toast';

export default function ProModal() {
  const { isOpen, closeProModal, upgradeToPro } = usePro();

  if (!isOpen) return null;

  const handleUpgrade = () => {
    if (typeof window !== 'undefined' && (window as any).confetti) {
      (window as any).confetti({ particleCount: 250, spread: 100, origin: { y: 0.5 } });
    }
    setTimeout(() => {
      upgradeToPro();
      toast.success('Tebrikler! DocLab AI Pro üyesi oldunuz. Sınırsız gücün tadını çıkarın! 🎉', { duration: 4000 });
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <Script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js" strategy="lazyOnload" />
      <div className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col md:flex-row relative animate-in zoom-in-95 duration-300">
        <button onClick={closeProModal} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 bg-slate-100 rounded-full p-2 transition-colors z-10">
          <X size={20} />
        </button>
        
        {/* Free Plan */}
        <div className="flex-1 p-8 md:p-10 border-b md:border-b-0 md:border-r border-slate-100 bg-slate-50/50">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-sm font-semibold mb-6">Başlangıç</div>
           <h3 className="text-2xl font-bold text-slate-800 mb-2">Free Plan</h3>
           <div className="flex items-baseline gap-1 mb-6"><span className="text-4xl font-black text-slate-900">$0</span><span className="text-slate-500 font-medium">/ay</span></div>
           <p className="text-slate-600 mb-8 text-sm leading-relaxed">Öğrenciler ve sistemi denemek isteyenler için ideal başlangıç paketi.</p>
           
           <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-slate-600"><Check size={18} className="text-emerald-500" /> Günde 3 PDF Yükleme (Kredi)</li>
              <li className="flex items-center gap-3 text-slate-600"><Check size={18} className="text-emerald-500" /> Sınırlı AI Chat</li>
              <li className="flex items-center gap-3 text-slate-400 line-through opacity-70"><X size={18} className="text-slate-300" /> Canlı Kod Çalıştırma Motoru</li>
              <li className="flex items-center gap-3 text-slate-400 line-through opacity-70"><X size={18} className="text-slate-300" /> PDF Sınav Çıktısı Alma</li>
           </ul>
        </div>

        {/* Pro Plan */}
        <div className="flex-1 p-8 md:p-10 relative bg-gradient-to-br from-indigo-900 to-slate-900 text-white overflow-hidden">
           <div className="absolute top-0 right-0 p-32 bg-indigo-500 rounded-full blur-[100px] opacity-20"></div>
           <div className="relative z-10">
               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-sm font-semibold mb-6 border border-indigo-500/30"><Sparkles size={14}/> En Popüler</div>
               <h3 className="text-2xl font-bold text-white mb-2">Pro Plan</h3>
               <div className="flex items-baseline gap-1 mb-6"><span className="text-4xl font-black text-white">$9</span><span className="text-indigo-200 font-medium">/ay (veya 299 ₺)</span></div>
               <p className="text-indigo-100/80 mb-8 text-sm leading-relaxed">Sınırları kaldırmak ve tam performanslı DocLab AI deneyimi yaşamak isteyen profesyoneller için.</p>
               
               <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3 text-white"><Check size={18} className="text-indigo-400" /> Sınırsız PDF Yükleme</li>
                  <li className="flex items-center gap-3 text-white"><Check size={18} className="text-indigo-400" /> Canlı C# / SQL Kod Çalıştırma</li>
                  <li className="flex items-center gap-3 text-white"><Check size={18} className="text-indigo-400" /> Sınırsız AI Copilot Chat</li>
                  <li className="flex items-center gap-3 text-white"><Check size={18} className="text-indigo-400" /> Detaylı Öğrenci İstatistikleri</li>
               </ul>
               
               <button onClick={handleUpgrade} className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-400 hover:to-violet-400 text-white shadow-xl shadow-indigo-500/25 transition-all active:scale-95 flex items-center justify-center gap-2">
                 <Zap size={20} className="fill-current" /> Pro'ya Yükselt
               </button>
               <p className="text-center text-xs text-indigo-200/50 mt-4">İstediğiniz zaman iptal edebilirsiniz.</p>
           </div>
        </div>
      </div>
    </div>
  );
}
