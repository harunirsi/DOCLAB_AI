'use client';
import Link from 'next/link';
import { BookOpen, Target, Code2, BarChart3, GraduationCap, Building2, ChevronDown, Zap } from 'lucide-react';
import { UserButton, SignedIn, SignedOut } from '@clerk/nextjs';
import { usePro } from '../context/ProContext';

export default function Navbar() {
  const { credits, isPro, openProModal } = usePro();
  
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-6 py-4 flex items-center justify-between">
      {/* Logo Area */}
      <Link href="/" className="flex items-center gap-2 font-extrabold text-xl text-slate-900 group">
        <div className="bg-indigo-600 p-2 rounded-lg text-white group-hover:bg-indigo-700 transition-colors">
          <BookOpen size={20} />
        </div>
        <span className="tracking-tight">DocLab<span className="text-indigo-600">.ai</span></span>
      </Link>
      
      {/* Center Links with Dropdowns */}
      <div className="hidden lg:flex items-center gap-1 text-sm font-semibold text-slate-600 bg-slate-100/50 border border-slate-200/60 rounded-full p-1 shadow-inner backdrop-blur-sm">
        
        {/* Features Dropdown */}
        <div className="relative group cursor-pointer flex items-center">
          <span className="flex items-center gap-1.5 px-5 py-2 rounded-full transition-all duration-300 hover:bg-white hover:shadow-[0_2px_10px_-2px_rgba(0,0,0,0.08)] hover:text-indigo-600 border border-transparent hover:border-slate-200/80">
            Features <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200 opacity-50 group-hover:opacity-100"/>
          </span>
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-0 pt-4 w-72 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
            <div className="bg-white rounded-xl shadow-xl border border-slate-100 p-2 flex flex-col gap-1 relative z-50">
              <Link href="/#features" className="flex items-start gap-3 p-3 hover:bg-slate-50 rounded-lg transition-colors group/item">
                <div className="bg-indigo-50 p-2 rounded-md group-hover/item:bg-indigo-100"><Target size={18} className="text-indigo-600"/></div>
                <div>
                  <div className="font-bold text-slate-800">AI Quiz Generator</div>
                  <div className="text-xs text-slate-500 font-normal mt-0.5">Saniyeler içinde test üretin.</div>
                </div>
              </Link>
              <Link href="/#features" className="flex items-start gap-3 p-3 hover:bg-slate-50 rounded-lg transition-colors group/item">
                <div className="bg-indigo-50 p-2 rounded-md group-hover/item:bg-indigo-100"><Code2 size={18} className="text-indigo-600"/></div>
                <div>
                  <div className="font-bold text-slate-800">Monaco Code Sandbox</div>
                  <div className="text-xs text-slate-500 font-normal mt-0.5">Gerçek ortamda kod pratikleri.</div>
                </div>
              </Link>
              <Link href="/#features" className="flex items-start gap-3 p-3 hover:bg-slate-50 rounded-lg transition-colors group/item">
                <div className="bg-indigo-50 p-2 rounded-md group-hover/item:bg-indigo-100"><BarChart3 size={18} className="text-indigo-600"/></div>
                <div>
                  <div className="font-bold text-slate-800">Weak Point Analytics</div>
                  <div className="text-xs text-slate-500 font-normal mt-0.5">Eksiklerinizi keşfedin.</div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Use Cases Dropdown */}
        <div className="relative group cursor-pointer flex items-center">
          <span className="flex items-center gap-1.5 px-5 py-2 rounded-full transition-all duration-300 hover:bg-white hover:shadow-[0_2px_10px_-2px_rgba(0,0,0,0.08)] hover:text-indigo-600 border border-transparent hover:border-slate-200/80">
            Use Cases <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200 opacity-50 group-hover:opacity-100"/>
          </span>
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-0 pt-4 w-72 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
            <div className="bg-white rounded-xl shadow-xl border border-slate-100 p-2 flex flex-col gap-1 relative z-50">
              <Link href="/#use-cases" className="flex items-start gap-3 p-3 hover:bg-slate-50 rounded-lg transition-colors group/item">
                <div className="bg-emerald-50 p-2 rounded-md group-hover/item:bg-emerald-100"><GraduationCap size={18} className="text-emerald-600"/></div>
                <div>
                  <div className="font-bold text-slate-800">Students</div>
                  <div className="text-xs text-slate-500 font-normal mt-0.5">Sınavlarınıza harika hazırlanın.</div>
                </div>
              </Link>
              <Link href="/#use-cases" className="flex items-start gap-3 p-3 hover:bg-slate-50 rounded-lg transition-colors group/item">
                <div className="bg-blue-50 p-2 rounded-md group-hover/item:bg-blue-100"><Code2 size={18} className="text-blue-600"/></div>
                <div>
                  <div className="font-bold text-slate-800">Developers & Devs</div>
                  <div className="text-xs text-slate-500 font-normal mt-0.5">Yeni dilleri pratikle öğrenin.</div>
                </div>
              </Link>
              <Link href="/#use-cases" className="flex items-start gap-3 p-3 hover:bg-slate-50 rounded-lg transition-colors group/item">
                <div className="bg-purple-50 p-2 rounded-md group-hover/item:bg-purple-100"><Building2 size={18} className="text-purple-600"/></div>
                <div>
                  <div className="font-bold text-slate-800">Enterprise / Teams</div>
                  <div className="text-xs text-slate-500 font-normal mt-0.5">Ekiplerinizi test edin.</div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        <Link href="/#pricing" className="px-5 py-2 rounded-full transition-all duration-300 hover:bg-white hover:shadow-[0_2px_10px_-2px_rgba(0,0,0,0.08)] hover:text-indigo-600 border border-transparent hover:border-slate-200/80">Pricing</Link>
        <Link href="/#faq" className="px-5 py-2 rounded-full transition-all duration-300 hover:bg-white hover:shadow-[0_2px_10px_-2px_rgba(0,0,0,0.08)] hover:text-indigo-600 border border-transparent hover:border-slate-200/80">FAQ</Link>
      </div>

      {/* Right Area (Auth) */}
      <div className="flex items-center gap-4">
        <SignedIn>
          {isPro ? (
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-indigo-500/10 to-violet-500/10 border border-indigo-200/50 rounded-lg text-sm font-bold text-indigo-600">
              <Zap size={16} className="fill-indigo-600" /> Pro Üye
            </div>
          ) : (
            <button onClick={openProModal} className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-lg text-sm font-bold text-slate-700 transition-colors">
              <Zap size={16} className="text-amber-500 fill-amber-500" /> {credits}/3 Kredi
            </button>
          )}

          <Link href="/history" className="hidden sm:block text-sm font-bold text-slate-600 hover:text-indigo-600 transition-all duration-300 px-2 py-2">
            History
          </Link>
          <Link href="/dashboard" className="hidden sm:block text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-all duration-300 px-4 py-2 bg-indigo-50 hover:bg-indigo-100 rounded-xl hover:-translate-y-0.5">
            Dashboard
          </Link>
          <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>
          <UserButton 
            afterSignOutUrl="/" 
            appearance={{
              elements: {
                userButtonAvatarBox: "w-9 h-9 border border-slate-200 shadow-sm"
              }
            }}
          />
        </SignedIn>
        <SignedOut>
          <Link href="/login" className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors hover:bg-slate-50 rounded-lg">
            Sign In
          </Link>
          <Link href="/login" className="quiz-btn-primary px-5 py-2.5 text-sm inline-block text-center">
            Get Started Free
          </Link>
        </SignedOut>
      </div>
    </nav>
  );
}
