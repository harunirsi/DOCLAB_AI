'use client';

import { SignIn } from '@clerk/nextjs';
import { BookOpen, Star, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white selection:bg-indigo-500/20 selection:text-indigo-900">
      
      {/* LEFT COLUMN (Auth) */}
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 bg-slate-50 border-r border-slate-200">
        
        {/* Mobile Logo */}
        <Link href="/" className="md:hidden flex items-center gap-2 font-bold text-xl text-slate-900 mb-8">
          <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
            <BookOpen size={18} />
          </div>
          <span className="tracking-tight">DocLab<span className="text-indigo-600">.ai</span></span>
        </Link>
        
        <div className="w-full max-w-md">
          {/* We are utilizing Clerk's pre-built SignIn component but with custom routing if needed. 
              By default it handles its own state. */}
          <SignIn 
            routing="hash" 
            afterSignInUrl="/dashboard"
            appearance={{
              elements: {
                formButtonPrimary: "bg-indigo-600 hover:bg-indigo-700 shadow-sm",
                card: "shadow-none border-none bg-transparent w-full",
                headerTitle: "text-2xl font-bold text-slate-900",
                headerSubtitle: "text-slate-500"
              }
            }} 
          />
        </div>
      </div>

      {/* RIGHT COLUMN (Branding / Visuals) */}
      <div className="hidden md:flex w-1/2 bg-slate-900 relative overflow-hidden flex-col items-center justify-center p-12">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="relative z-10 w-full max-w-lg">
          
          <Link href="/" className="flex items-center gap-2 font-bold text-2xl text-white mb-12">
            <div className="bg-indigo-500 p-2 rounded-lg text-white">
              <BookOpen size={24} />
            </div>
            <span className="tracking-tight">DocLab<span className="text-indigo-400">.ai</span></span>
          </Link>

          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
            Teknik sınavlara hazırlanmanın <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">en akıllı yolu.</span>
          </h2>
          
          {/* Mini CSS Mockup floating */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl mb-8 shadow-2xl shadow-black/50 transform rotate-2 hover:rotate-0 transition-transform duration-500">
             <h3 className="font-bold text-lg text-white mb-4 leading-snug">C#'ta async-await yapısı ne işe yarar?</h3>
             
             <div className="space-y-2 mb-4">
               <div className="p-3 rounded-lg border border-white/10 text-slate-300 text-sm flex items-center gap-3 bg-white/5">
                 <div className="w-5 h-5 rounded border border-white/20 flex items-center justify-center text-[10px]">A</div>
                 Veritabanını kilitler.
               </div>
               <div className="p-3 rounded-lg border-2 border-emerald-400/50 bg-emerald-400/10 text-emerald-100 text-sm font-medium flex items-center gap-3">
                 <div className="w-5 h-5 rounded bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold">B</div>
                 Thread'in bloke olmasını engeller.
                 <CheckCircle size={16} className="text-emerald-400 ml-auto" />
               </div>
             </div>
             
             <div className="bg-slate-900 rounded-lg p-3 font-mono text-xs text-slate-400 border border-slate-700">
               <span className="text-blue-400">await</span> _context.Users.<span className="text-yellow-200">ToListAsync</span>();
             </div>
          </div>

          {/* Testimonial */}
          <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50">
            <div className="flex gap-1 text-amber-400 mb-3">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="text-slate-300 text-sm italic mb-4 leading-relaxed">
              "C# ve SQL final sınavlarımı DocLab AI sayesinde zorlanmadan geçtim. Sadece notlarımı yükledim ve sistem benim için harika çalışma senaryoları üretti."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">AK</div>
              <div>
                <div className="text-white font-bold text-sm">Ahmet K.</div>
                <div className="text-slate-400 text-xs">Yazılım Mühendisliği Öğrencisi</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
