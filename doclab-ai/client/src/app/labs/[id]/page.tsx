"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Editor from '@monaco-editor/react';
import { ArrowRight, CheckCircle, XCircle, ArrowLeft, Trophy, RotateCcw, Download, BookOpen, Layers, PlayCircle, MessageCircle, Flame, Share2, FileText, CheckSquare, Timer, ThumbsUp, ThumbsDown } from 'lucide-react';
import Script from 'next/script';
import toast from 'react-hot-toast';
import { fetchLabById, saveLabProgress } from '../../../services/api';
import { Lab, Question } from '../../../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import LabChatSidebar from '../../../components/LabChatSidebar';
import { useAuth } from '@clerk/nextjs';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function LabPage() {
  const params = useParams();
  const router = useRouter();
  const { getToken } = useAuth();
  
  const [lab, setLab] = useState<Lab | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isChecked, setIsChecked] = useState(false);
  const [showResult, setShowResult] = useState(false);
  
  // New features
  const [viewMode, setViewMode] = useState<'quiz' | 'flashcard'>('quiz');
  const [isFlipped, setIsFlipped] = useState(false);
  
  // Gamification State
  const [streak, setStreak] = useState(0);
  
  // Chat Sidebar State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);

  // Time Attack State
  const [isTimeAttack, setIsTimeAttack] = useState(false);
  const [timeLeft, setTimeLeft] = useState(45);
  const [totalTimeSpent, setTotalTimeSpent] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());

  // Code Execution State
  const [executing, setExecuting] = useState(false);
  const [output, setOutput] = useState<{ stdout?: string; stderr?: string } | null>(null);

  useEffect(() => {
    if (params.id) {
      loadLab(params.id as string);
    }
  }, [params.id]);

  useEffect(() => {
    if (isTimeAttack && !showResult && !loading && !error && !isChecked && viewMode === 'quiz') {
      if (timeLeft > 0) {
        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        return () => clearTimeout(timer);
      } else if (timeLeft === 0) {
         toast.error("Süre Doldu! ⏳", { duration: 2000, id: 'timeup' });
         if (!userAnswers[lab?.questions[currentIndex]?.id || '']) {
            setStreak(0); // reset streak if missed
         }
         handleNext();
      }
    }
  }, [isTimeAttack, timeLeft, showResult, loading, error, isChecked, viewMode, currentIndex, userAnswers, lab]);

  const loadLab = async (id: string) => {
    try {
      setLoading(true);
      const data = await fetchLabById(id);
      setLab(data);
    } catch (err) {
      setError('Failed to load quiz.');
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async () => {
    if (!lab?.questions) return;
    
    // Calculate time spent on this question
    const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000);
    setTotalTimeSpent(prev => prev + timeSpent);
    setQuestionStartTime(Date.now());
    setTimeLeft(45); // Reset timer

    if (currentIndex < lab.questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsChecked(false);
      setIsFlipped(false);
      setOutput(null);
    } else {
      setShowResult(true);
      // Calculate score and save it to the DB
      let correctCount = 0;
      lab.questions.forEach(q => {
        const answer = userAnswers[q.id] || '';
        if (answer.trim() === q.correctAnswer.trim()) correctCount++;
      });
      const percentage = Math.round((correctCount / lab.questions.length) * 100);
      try {
        const token = await getToken();
        if (token) {
          await saveLabProgress(lab.id, percentage, token);
        }
      } catch(e) {
        console.error('Skor kaydedilemedi:', e);
      }
    }
  };

  const handleOptionSelect = (option: string) => {
    if (isChecked || viewMode === 'flashcard') return; 
    const currentQ = lab?.questions?.[currentIndex];
    if (currentQ) {
      setUserAnswers(prev => ({ ...prev, [currentQ.id]: option }));
      // Optional: Auto-check instantly like Quizgecko
    }
  };

  const submitAnswer = () => {
    setIsChecked(true);
    const currentQ = lab?.questions?.[currentIndex];
    const userAnswer = userAnswers[currentQ!.id] || '';
    if (userAnswer.trim() === currentQ!.correctAnswer.trim()) {
      setStreak(s => s + 1);
    } else {
      setStreak(0);
    }
  };

  const handleRunCode = async () => {
    const currentQ = lab?.questions?.[currentIndex];
    if (!currentQ) return;
    const code = userAnswers[currentQ.id] || currentQ.initialCode || '';
    if (!code.trim()) return;

    setExecuting(true);
    setOutput(null);

    try {
      let language = 'javascript';
      let version = '18.15.0'; // Piston version for JS

      if (currentQ.type === 'SQL_PRACTICE') {
        language = 'sqlite3';
        version = '3.36.0';
      } else if (code.includes('using System;') || code.includes('namespace ')) {
        language = 'csharp';
        version = '6.12.0'; // Mono version for C#
      }

      const res = await fetch('https://emkc.org/api/v2/piston/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          version,
          files: [{ content: code }]
        })
      });

      const data = await res.json();
      if (data.run) {
        setOutput({ stdout: data.run.stdout, stderr: data.run.stderr });
      } else {
        setOutput({ stderr: data.message || 'Execution error' });
      }
    } catch (err) {
      setOutput({ stderr: 'Failed to connect to execution server.' });
    } finally {
      setExecuting(false);
    }
  };

  const handleCodeChange = (value: string | undefined) => {
    if (isChecked) return;
    const currentQ = lab?.questions?.[currentIndex];
    if (currentQ && value !== undefined) {
      setUserAnswers(prev => ({ ...prev, [currentQ.id]: value }));
    }
  };

  const exportAsText = () => {
    if (!lab) return;
    let content = `Quiz: ${lab.title}\n\n`;
    lab.questions?.forEach((q, i) => {
      content += `Q${i+1}: ${q.questionText}\n`;
      if (q.type === 'MULTIPLE_CHOICE' && q.options) {
        q.options.forEach(opt => content += `- ${opt}\n`);
      }
      content += `Answer: ${q.correctAnswer}\n\n`;
    });
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${lab.title.replace(/\s+/g, '_')}.txt`;
    a.click();
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/labs/${lab?.id}`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success('Paylaşım linki kopyalandı! 🔗');
    } catch (err) {
      toast.error('Link kopyalanamadı.');
    }
  };

  const exportAsPDF = (withAnswers: boolean) => {
    if (!lab) return;
    const element = document.createElement('div');
    element.innerHTML = `
      <div style="padding: 40px; font-family: Arial, sans-serif; color: #333;">
        <h1 style="text-align: center; color: #4f46e5; margin-bottom: 10px;">${lab.title}</h1>
        <p style="text-align: center; color: #666; font-size: 14px; margin-bottom: 40px;">DocLab AI Quiz</p>
        ${lab.questions.map((q, i) => `
          <div style="margin-bottom: 30px; page-break-inside: avoid;">
            <h3 style="font-size: 16px; margin-bottom: 15px;">Soru ${i + 1}: ${q.questionText}</h3>
            ${q.type === 'MULTIPLE_CHOICE' && q.options ? `
              <div style="margin-left: 20px;">
                ${q.options.map(opt => `
                  <div style="margin-bottom: 8px; font-size: 15px; ${withAnswers && opt === q.correctAnswer ? 'font-weight: bold; color: #10b981;' : ''}">
                    • ${opt}
                  </div>
                `).join('')}
              </div>
            ` : `
              <div style="margin-top: 10px; margin-bottom: 15px; padding: 15px; border: 1px dashed #ccc; border-radius: 8px; min-height: 80px;">
                ${withAnswers ? `<strong>Cevap/Kod:</strong><br><pre style="white-space: pre-wrap; font-family: monospace; font-size: 13px;">${q.correctAnswer}</pre>` : '<em>(Cevap alanı)</em>'}
              </div>
            `}
            ${withAnswers && q.explanation ? `<p style="margin-top: 10px; font-size: 13px; color: #666; background: #f8fafc; padding: 10px; border-left: 3px solid #4f46e5;"><strong>Açıklama:</strong> ${q.explanation}</p>` : ''}
          </div>
        `).join('')}
      </div>
    `;
    
    const opt = {
      margin: 0,
      filename: `${lab.title.replace(/\s+/g, '_')}${withAnswers ? '_Cevapli' : ''}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    if (typeof window !== 'undefined' && (window as any).html2pdf) {
      (window as any).html2pdf().set(opt).from(element).save();
      toast.success('PDF indirmesi başlıyor...');
    } else {
      toast.error('PDF oluşturucu henüz yüklenmedi, lütfen bekleyin.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-slate-50">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-12 w-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
          <div className="text-slate-500 font-medium">Preparing your learning materials...</div>
        </div>
      </div>
    );
  }

  if (error || !lab || !lab.questions || lab.questions.length === 0) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center bg-slate-50 p-4 text-center">
        <XCircle className="h-16 w-16 text-rose-500 mb-4" />
        <h2 className="text-2xl font-bold mb-2 text-slate-800">Oops!</h2>
        <p className="text-slate-600 mb-6">{error || 'No questions found for this quiz.'}</p>
        <button onClick={() => router.push('/')} className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition">
          Return Home
        </button>
      </div>
    );
  }

  // --- SONUÇ EKRANI (RESULT) ---
  if (showResult) {
    let correctCount = 0;
    lab.questions.forEach(q => {
      const userAnswer = userAnswers[q.id] || '';
      if (userAnswer.trim() === q.correctAnswer.trim()) {
        correctCount++;
      }
    });
    
    const percentage = Math.round((correctCount / lab.questions.length) * 100);

    return (
      <div className="min-h-[calc(100vh-80px)] bg-slate-50 py-12 px-4 flex flex-col items-center justify-center">
        {percentage >= 70 && (
          <Script 
            src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js" 
            onLoad={() => {
              if ((window as any).confetti) {
                (window as any).confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
              }
            }}
          />
        )}
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-sm border border-slate-200 p-10 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-400 to-indigo-600"></div>
          <Trophy className={cn("h-20 w-20 mx-auto mb-6", percentage >= 70 ? "text-amber-400" : "text-slate-300")} />
          <h1 className="text-3xl font-extrabold mb-2 text-slate-900">Quiz Completed!</h1>
          <p className="text-slate-500 text-base mb-8">{lab.title}</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Score</div>
              <div className={cn("text-3xl font-black", percentage >= 70 ? "text-emerald-500" : "text-amber-500")}>
                {percentage}%
              </div>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Correct</div>
              <div className="text-3xl font-black text-slate-800">
                {correctCount} <span className="text-xl text-slate-400">/ {lab.questions.length}</span>
              </div>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Ort. Süre</div>
              <div className="text-3xl font-black text-slate-800">{Math.round(totalTimeSpent / lab.questions.length)}s</div>
            </div>
            {isTimeAttack ? (
              <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100">
                <div className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-1">Hız Bonusu</div>
                <div className="text-3xl font-black text-rose-600">+{Math.max(0, 45 - Math.round(totalTimeSpent / lab.questions.length)) * 10}XP</div>
              </div>
            ) : (
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Max Streak</div>
                <div className="text-3xl font-black text-orange-500 flex items-center gap-1"><Flame size={24}/>{streak}</div>
              </div>
            )}
          </div>

          <div className="flex gap-4 justify-center">
            <button onClick={() => window.location.reload()} className="px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold rounded-xl flex items-center gap-2 transition">
              <RotateCcw size={18} /> Retry Quiz
            </button>
            <button onClick={exportAsText} className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl flex items-center gap-2 transition shadow-sm shadow-indigo-600/20">
              <Download size={18} /> Export as TXT
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- SORU / FLASHCARD EKRANI ---
  const question = lab.questions[currentIndex];
  const progress = ((currentIndex + 1) / lab.questions.length) * 100;
  const userAnswer = userAnswers[question.id] || '';
  const isSelected = userAnswer !== '';
  const isCorrect = userAnswer.trim() === question.correctAnswer.trim();

  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-50 flex flex-col">
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js" strategy="lazyOnload" />
      
      {/* Header Toolbar */}
      <header className="bg-white border-b border-slate-200 sticky top-16 z-10 px-4 sm:px-6 py-3 flex flex-wrap gap-4 items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => router.push('/')} className="text-slate-400 hover:text-slate-700 transition flex items-center gap-2 text-sm font-medium">
            <ArrowLeft size={18} /> Back
          </button>
          <div className="h-6 w-px bg-slate-200"></div>
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button 
              onClick={() => { setViewMode('quiz'); setIsChecked(false); }}
              className={cn("px-4 py-1.5 rounded-md text-sm font-semibold flex items-center gap-2 transition-all", viewMode === 'quiz' ? "bg-white text-indigo-700 shadow-sm" : "text-slate-500 hover:text-slate-700")}
            >
              <BookOpen size={16}/> Test Modu
            </button>
            <button 
              onClick={() => setViewMode('flashcard')}
              className={cn("px-4 py-1.5 rounded-md text-sm font-semibold flex items-center gap-2 transition-all", viewMode === 'flashcard' ? "bg-white text-indigo-700 shadow-sm" : "text-slate-500 hover:text-slate-700")}
            >
              <Layers size={16}/> Flashcard Modu
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Time Attack Toggle */}
          <label className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 transition hidden lg:flex">
            <div className="relative">
              <input type="checkbox" className="sr-only" checked={isTimeAttack} onChange={(e) => setIsTimeAttack(e.target.checked)} disabled={currentIndex > 0} />
              <div className={cn("block w-9 h-5 rounded-full transition-colors", isTimeAttack ? "bg-rose-500" : "bg-slate-300")}></div>
              <div className={cn("absolute left-1 top-1 bg-white w-3 h-3 rounded-full transition-transform", isTimeAttack && "transform translate-x-4")}></div>
            </div>
            <span className="text-sm font-bold text-slate-600 flex items-center gap-1"><Timer size={16} className={isTimeAttack ? "text-rose-500" : ""} /> Süreli Mod</span>
          </label>

          {/* Streak Counter */}
          <div className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-bold text-sm transition-all duration-300",
            streak >= 3 ? "bg-orange-100 border-orange-300 text-orange-600 shadow-sm shadow-orange-500/20" 
            : streak > 0 ? "bg-amber-50 border-amber-200 text-amber-600" 
            : "bg-slate-50 border-slate-200 text-slate-400 hidden sm:flex"
          )}>
            <Flame size={16} className={cn(streak >= 3 && "fill-orange-500 animate-bounce")} />
            {streak} Streak
          </div>

          <button 
            onClick={() => setIsChatOpen(true)} 
            className="text-indigo-600 hover:text-white hover:bg-indigo-600 transition flex items-center gap-1.5 text-sm font-bold px-3 py-1.5 rounded-lg bg-indigo-50 border border-indigo-100"
          >
            <MessageCircle size={16}/> AI Copilot
          </button>
          
          <button 
            onClick={handleShare}
            className="text-slate-600 hover:text-indigo-600 transition flex items-center gap-1.5 text-sm font-bold px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-sm hover:shadow-md hidden sm:flex"
          >
            <Share2 size={16}/> Sınavı Paylaş
          </button>
          
          <div className="relative">
            <button 
              onClick={() => setShowExportMenu(!showExportMenu)}
              className="text-slate-600 hover:text-indigo-600 transition flex items-center gap-1.5 text-sm font-bold px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-sm hover:shadow-md hidden sm:flex"
            >
              <Download size={16}/> Sınavı İndir
            </button>
            
            {showExportMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden py-1">
                <button 
                  onClick={() => { exportAsPDF(false); setShowExportMenu(false); }}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 flex items-center gap-2 transition"
                >
                  <FileText size={16} /> Sınav Metni (PDF)
                </button>
                <button 
                  onClick={() => { exportAsPDF(true); setShowExportMenu(false); }}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 flex items-center gap-2 transition"
                >
                  <CheckSquare size={16} /> Cevap Anahtarlı (PDF)
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Time Attack Bar */}
      {isTimeAttack && viewMode === 'quiz' && !showResult && (
        <div className="w-full bg-slate-200 h-2">
          <div className={cn("h-full transition-all duration-1000 ease-linear", timeLeft > 15 ? "bg-emerald-500" : timeLeft > 5 ? "bg-amber-500" : "bg-rose-500")} style={{ width: `${(timeLeft / 45) * 100}%` }}></div>
        </div>
      )}

      {/* Progress Bar & Gamification */}
      <div className="w-full relative bg-slate-200 h-1.5 overflow-hidden">
        <div 
          className={cn(
            "h-1.5 transition-all duration-500 rounded-r-full relative",
            streak >= 3 ? "bg-gradient-to-r from-orange-400 via-rose-500 to-red-500" 
                       : "bg-gradient-to-r from-indigo-500 to-emerald-500"
          )} 
          style={{ width: `${progress}%` }}
        >
          {streak >= 3 && (
             <div className="absolute top-0 right-0 bottom-0 left-0 bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes.png')] opacity-20 animate-[slide_1s_linear_infinite]" style={{ backgroundSize: '10px 10px' }}></div>
          )}
        </div>
      </div>

      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-8 flex flex-col items-center">
        
        {viewMode === 'flashcard' ? (
          /* FLASHCARD MODE */
          <div className="w-full max-w-2xl mt-10">
            <div className="text-center mb-6">
              <span className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Card {currentIndex + 1} of {lab.questions.length}</span>
            </div>
            
            {/* Flip Card Container */}
            <div 
              className="relative w-full h-[400px] cursor-pointer group perspective"
              onClick={() => setIsFlipped(!isFlipped)}
              style={{ perspective: '1000px' }}
            >
              <div 
                className={cn("w-full h-full transition-all duration-500 preserve-3d absolute top-0 left-0")}
                style={{ transformStyle: 'preserve-3d', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
              >
                {/* Front */}
                <div className="absolute w-full h-full backface-hidden bg-white border-2 border-slate-200 rounded-3xl p-10 flex flex-col items-center justify-center text-center shadow-sm hover:border-indigo-300 hover:shadow-md transition-all" style={{ backfaceVisibility: 'hidden' }}>
                  <div className="text-indigo-600 text-xs font-bold uppercase mb-4 tracking-widest">Question</div>
                  <h2 className="text-2xl font-bold text-slate-800 px-4">{question.questionText}</h2>
                  {(question.type === 'CODE_SNIPPET' || question.type === 'SQL_PRACTICE') && question.initialCode && (
                     <div className="mt-6 w-full max-w-lg bg-slate-900 rounded-xl p-4 text-left overflow-x-auto shadow-inner">
                        <pre className="text-sm font-mono text-emerald-400">{question.initialCode}</pre>
                     </div>
                  )}
                  <div className="absolute bottom-8 animate-pulse flex flex-col items-center">
                    <span className="text-slate-400 text-sm font-medium bg-slate-50 px-4 py-2 rounded-full border border-slate-100 shadow-sm">Cevabı Görmek İçin Tıkla</span>
                  </div>
                </div>
                
                {/* Back */}
                <div className="absolute w-full h-full backface-hidden bg-indigo-50 border-2 border-indigo-200 rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-sm" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                  <div className="text-indigo-600 text-xs font-bold uppercase mb-4 tracking-widest">Answer</div>
                  <h2 className="text-xl font-bold text-slate-900 mb-4">{question.correctAnswer}</h2>
                  {question.explanation && (
                    <div className="bg-white/60 p-4 rounded-xl border border-indigo-100 text-slate-700 text-sm leading-relaxed w-full max-w-lg max-h-[150px] overflow-y-auto mb-6">
                      <strong className="text-indigo-800 block mb-1">Açıklama:</strong>
                      {question.explanation}
                    </div>
                  )}
                  
                  <div className="absolute bottom-8 w-full px-8 flex justify-center gap-4">
                     <button onClick={(e) => { e.stopPropagation(); handleNext(); }} className="px-6 py-2 rounded-xl bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 hover:border-rose-300 transition shadow-sm font-bold flex items-center gap-2"><ThumbsDown size={16}/> Zordu</button>
                     <button onClick={(e) => { e.stopPropagation(); handleNext(); }} className="px-6 py-2 rounded-xl bg-emerald-500 border border-emerald-600 text-white hover:bg-emerald-600 transition shadow-sm font-bold flex items-center gap-2"><ThumbsUp size={16}/> Kolaydı</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center mt-12 w-full px-4">
              <button onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))} disabled={currentIndex === 0} className="px-6 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold disabled:opacity-50 hover:bg-slate-50 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 shadow-sm">Önceki</button>
              <div className="text-sm font-bold text-slate-400 bg-slate-100 px-4 py-2 rounded-full">Kart {currentIndex + 1} / {lab.questions.length}</div>
              <button onClick={handleNext} className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold hover:shadow-indigo-500/40 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 shadow-md">Sonraki Kart</button>
            </div>
          </div>
        ) : (
          /* QUIZ MODE */
          <div className={cn("w-full flex gap-8 mt-6", (question.type === 'CODE_SNIPPET' || question.type === 'SQL_PRACTICE') ? "flex-col lg:flex-row" : "flex-col max-w-3xl")}>
            
            {/* Left Side: Question */}
            <div className="flex-1">
              <div className="flex justify-between items-end mb-6">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">Question {currentIndex + 1}</span>
                <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md">
                  {question.type === 'MULTIPLE_CHOICE' ? 'Multiple Choice' : 'Code Practice'}
                </span>
              </div>

              <h2 className="text-2xl font-bold text-slate-900 leading-snug mb-8">
                {question.questionText}
              </h2>

              {/* Options */}
              {question.type === 'MULTIPLE_CHOICE' && question.options && (
                <div className="space-y-3 mb-8">
                  {question.options.map((opt, idx) => {
                    const selected = userAnswer === opt;
                    
                    let optionClass = "border-slate-200 bg-white hover:border-indigo-400 hover:bg-indigo-50 text-slate-700 cursor-pointer hover:-translate-y-0.5 hover:shadow-sm";
                    if (selected && !isChecked) optionClass = "border-indigo-500 bg-indigo-50 text-indigo-900 ring-1 ring-indigo-500 scale-[1.02] shadow-md hover:translate-y-0";
                    
                    if (isChecked) {
                      if (opt === question.correctAnswer) {
                        optionClass = "border-emerald-500 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-500 scale-[1.02] shadow-md animate-pop"; 
                      } else if (selected) {
                        optionClass = "border-rose-500 bg-rose-50 text-rose-900 ring-1 ring-rose-500 scale-[1.02] shadow-md animate-pop"; 
                      } else {
                        optionClass = "border-slate-100 bg-slate-50 opacity-50 cursor-default"; 
                      }
                    }

                    const badgeLetter = String.fromCharCode(65 + idx); // A, B, C, D

                    return (
                      <button
                        key={idx}
                        onClick={() => handleOptionSelect(opt)}
                        disabled={isChecked}
                        className={cn(
                          "w-full text-left p-4 rounded-xl border-2 transition-all duration-300 flex items-center gap-4 group",
                          optionClass
                        )}
                      >
                        <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold border transition-colors", 
                          (selected && !isChecked) ? "bg-indigo-600 border-indigo-600 text-white" : 
                          (isChecked && opt === question.correctAnswer) ? "bg-emerald-500 border-emerald-500 text-white" :
                          (isChecked && selected) ? "bg-rose-500 border-rose-500 text-white" :
                          "bg-slate-100 border-slate-200 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600 group-hover:border-indigo-200"
                        )}>
                          {badgeLetter}
                        </div>
                        <span className="flex-1 font-medium">{opt}</span>
                        {isChecked && opt === question.correctAnswer && <CheckCircle size={22} className="text-emerald-500" />}
                        {isChecked && selected && opt !== question.correctAnswer && <XCircle size={22} className="text-rose-500" />}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Submit Button */}
              {!isChecked && question.type === 'MULTIPLE_CHOICE' && (
                <button 
                  onClick={submitAnswer}
                  disabled={!isSelected}
                  className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-violet-600 disabled:from-slate-300 disabled:to-slate-400 disabled:shadow-none disabled:translate-y-0 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
                >
                  Submit Answer
                </button>
              )}

              {/* Feedback Accordion */}
              {isChecked && (
                <div className="mt-6 animate-in slide-in-from-top-4 fade-in duration-300">
                  <div className={cn(
                    "p-6 rounded-2xl border mb-6",
                    isCorrect ? "bg-emerald-50 border-emerald-200" : "bg-rose-50 border-rose-200"
                  )}>
                    <div className="flex items-center gap-2 mb-3">
                      {isCorrect ? <CheckCircle className="text-emerald-600" size={24} /> : <XCircle className="text-rose-600" size={24} />}
                      <h3 className={cn("font-bold text-xl", isCorrect ? "text-emerald-800" : "text-rose-800")}>
                        {isCorrect ? "Correct!" : "Incorrect"}
                      </h3>
                    </div>
                    
                    {!isCorrect && (question.type === 'CODE_SNIPPET' || question.type === 'SQL_PRACTICE') && (
                      <div className="mb-4 mt-4">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">Expected Solution:</span>
                        <pre className="bg-white p-4 rounded-xl border border-slate-200 text-sm overflow-x-auto text-slate-800 font-mono shadow-sm">
                          {question.correctAnswer}
                        </pre>
                      </div>
                    )}

                    {question.explanation && (
                      <div className="mt-4 pt-4 border-t border-slate-200/50">
                        <span className="font-bold text-sm uppercase tracking-wider text-slate-500 block mb-2">Explanation</span>
                        <p className={cn("leading-relaxed", isCorrect ? "text-emerald-900" : "text-rose-900")}>
                          {question.explanation}
                        </p>
                      </div>
                    )}
                  </div>

                  <button 
                    onClick={handleNext}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-slate-800 to-slate-900 hover:from-slate-700 hover:to-slate-800 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-slate-900/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
                  >
                    {currentIndex < lab.questions.length - 1 ? 'Continue to Next Question' : 'View Results'} <ArrowRight size={20} />
                  </button>
                </div>
              )}
            </div>

            {/* Right Side: Code Editor (only for code questions) */}
            {(question.type === 'CODE_SNIPPET' || question.type === 'SQL_PRACTICE') && (
              <div className="flex-1 min-w-0 lg:max-w-[50%] flex flex-col h-[600px] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl bg-slate-900 p-2">
                <div className="bg-[#1e1e1e] rounded-t-xl border-b border-[#333] text-slate-300 text-xs py-3 px-5 flex justify-between items-center font-mono">
                  <div className="flex gap-2 items-center">
                    <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                  </div>
                  <span>{question.type === 'CODE_SNIPPET' ? 'index.js' : 'query.sql'}</span>
                </div>
                <div className="flex-1 bg-[#1e1e1e] overflow-hidden relative">
                  <Editor
                    height="100%"
                    language={question.type === 'SQL_PRACTICE' ? 'sql' : 'javascript'}
                    theme="vs-dark"
                    value={userAnswer || question.initialCode || ''}
                    onChange={handleCodeChange}
                    options={{
                      minimap: { enabled: false },
                      fontSize: 14,
                      padding: { top: 20 },
                      readOnly: isChecked,
                      scrollBeyondLastLine: false,
                    }}
                  />
                </div>
                
                {/* Terminal Output */}
                {output && (
                  <div className="h-32 bg-black border-t border-[#333] p-3 overflow-y-auto font-mono text-sm relative">
                    <div className="text-slate-500 text-xs absolute top-2 right-4">Console</div>
                    {output.stderr && <div className="text-rose-400 whitespace-pre-wrap">{output.stderr}</div>}
                    {output.stdout && <div className="text-emerald-400 whitespace-pre-wrap">{output.stdout}</div>}
                    {(!output.stdout && !output.stderr) && <div className="text-slate-500 italic">No output</div>}
                  </div>
                )}
                
                <div className="bg-[#1e1e1e] p-3 border-t border-[#333] flex justify-between rounded-b-xl">
                  <button 
                    onClick={submitAnswer} 
                    disabled={!userAnswer || isChecked} 
                    className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white font-bold text-sm rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Submit Answer
                  </button>
                  <button 
                    onClick={handleRunCode} 
                    disabled={executing || !userAnswer || isChecked} 
                    className="px-6 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm rounded-lg shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:translate-y-0 flex items-center gap-2"
                  >
                    {executing ? (
                      <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Derleniyor...</>
                    ) : (
                      <><PlayCircle size={16} /> Kodu Çalıştır</>
                    )}
                  </button>
                </div>
              </div>
            )}

          </div>
        )}
      </main>

      {/* Floating Chat Button (if not open) */}
      {!isChatOpen && !showResult && (
        <button 
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-8 right-8 bg-slate-900 text-white p-4 rounded-full shadow-2xl hover:bg-slate-800 transition-all hover:scale-105 hover:-translate-y-1 z-30 flex items-center gap-2 group border border-slate-700"
        >
          <MessageCircle size={24} className="text-indigo-400 group-hover:text-indigo-300" />
          <span className="font-bold text-sm hidden group-hover:block px-1">AI Asistana Sor</span>
        </button>
      )}

      {/* Lab Chat Sidebar */}
      {!showResult && question && (
        <LabChatSidebar 
          isOpen={isChatOpen} 
          onClose={() => setIsChatOpen(false)} 
          labId={params.id as string} 
          questionId={question.id} 
        />
      )}
    </div>
  );
}
