'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, File, Loader2, Sparkles, FileText, Link as LinkIcon, Settings2 } from 'lucide-react';
import { uploadDocument, generateLab, uploadText, uploadUrl } from '../services/api';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useAuth } from '@clerk/nextjs';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { usePro } from '../context/ProContext';

export default function FileUploader({ onSuccess }: { onSuccess: (labId: string) => void }) {
  const { useCredit } = usePro();
  const [isUploading, setIsUploading] = useState(false);
  const [activeTab, setActiveTab] = useState<'pdf' | 'text' | 'url'>('pdf');
  const router = useRouter();

  // Inputs for other tabs
  const [textContent, setTextContent] = useState('');
  const [urlContent, setUrlContent] = useState('');

  // Settings State
  const [difficulty, setDifficulty] = useState('Medium');
  const [qCount, setQCount] = useState('10');
  const [types, setTypes] = useState({ mcq: true, code: true, tf: false });
  const { getToken } = useAuth();

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (activeTab !== 'pdf') return;
    const file = acceptedFiles[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast.error('Lütfen sadece PDF dosyası yükleyin.');
      return;
    }

    setIsUploading(true);
    const toastId = toast.loading('PDF yükleniyor ve analiz ediliyor... Lütfen bekleyin.');

    if (!useCredit()) {
      setIsUploading(false);
      toast.dismiss(toastId);
      return;
    }

    try {
      // 1. Clerk Token al
      const token = await getToken();
      if (!token) throw new Error('Oturum süresi dolmuş veya token alınamadı. Lütfen tekrar giriş yapın.');

      // 2. Yükle ve dokümanı al
      const response = await uploadDocument(file, token);
      
      // 3. Lab üretimi için generate tetikle
      const settings = { difficulty, qCount, types };
      toast.loading('Sorular oluşturuluyor...', { id: toastId });
      const genResponse = await generateLab(response.document.id, settings, token);

      toast.success('Sınav başarıyla oluşturuldu!', { id: toastId });
      onSuccess(genResponse.lab.id);
    } catch (error: any) {
      console.error('Upload Error:', error);
      let errorMsg = 'Sınav oluşturulurken bir hata meydana geldi.';
      if (error.response?.data?.error) {
        errorMsg = error.response.data.error;
      } else if (error.response?.data) {
        errorMsg = JSON.stringify(error.response.data);
      } else {
        errorMsg = error.message;
      }
      toast.error(errorMsg, { id: toastId, duration: 10000 });
      setIsUploading(false);
    }
  }, [activeTab, onSuccess, getToken]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    disabled: isUploading || activeTab !== 'pdf'
  });

  const handleTabClick = (tab: 'pdf' | 'text' | 'url') => {
    setActiveTab(tab);
  };

  const handleGenerate = async () => {
    try {
      const token = await getToken();
      if (!token) {
        toast.error('Oturum süresi dolmuş. Lütfen tekrar giriş yapın.');
        return;
      }

      let docId = '';
      const toastId = toast.loading('İçerik analiz ediliyor...');
      setIsUploading(true);

      if (!useCredit()) {
        setIsUploading(false);
        toast.dismiss(toastId);
        return;
      }

      const settings = { difficulty, qCount, types };

      if (activeTab === 'pdf') {
        toast.error('Lütfen PDF dosyasını yukarıdaki alana sürükleyip bırakın.', { id: toastId });
        setIsUploading(false);
        return;
      } else if (activeTab === 'text') {
        if (!textContent.trim()) {
          toast.error('Lütfen metin girin.', { id: toastId });
          setIsUploading(false);
          return;
        }
        const res = await uploadText(textContent, 'Metin Notu', token);
        docId = res.document.id;
      } else if (activeTab === 'url') {
        if (!urlContent.trim()) {
          toast.error('Lütfen geçerli bir URL girin.', { id: toastId });
          setIsUploading(false);
          return;
        }
        const res = await uploadUrl(urlContent, token);
        docId = res.document.id;
      }

      toast.loading('Sorular oluşturuluyor...', { id: toastId });
      const genResponse = await generateLab(docId, settings, token);

      toast.success('Sınav başarıyla oluşturuldu!', { id: toastId });
      onSuccess(genResponse.lab.id);
    } catch (error: any) {
      console.error('Upload Error:', error);
      let errorMsg = 'Sınav oluşturulurken bir hata meydana geldi.';
      if (error.response?.data?.error) errorMsg = error.response.data.error;
      else if (error.message) errorMsg = error.message;
      toast.error(errorMsg, { duration: 10000 });
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden">
      
      {/* Tabs */}
      <div className="flex items-center bg-slate-100 p-1 rounded-2xl gap-1 mb-6">
        <button onClick={() => handleTabClick('pdf')} className={clsx("flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-bold text-sm transition-all duration-300", activeTab === 'pdf' ? "bg-white shadow-sm text-indigo-700" : "text-slate-500 hover:text-slate-800 hover:bg-slate-200/50")}>
          <File size={16} /> <span className="hidden sm:inline">Upload PDF</span><span className="sm:hidden">PDF</span>
        </button>
        <button onClick={() => handleTabClick('text')} className={clsx("flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-bold text-sm transition-all duration-300", activeTab === 'text' ? "bg-white shadow-sm text-indigo-700" : "text-slate-500 hover:text-slate-800 hover:bg-slate-200/50")}>
          <FileText size={16} /> <span className="hidden sm:inline">Paste Text</span><span className="sm:hidden">Text</span>
        </button>
        <button onClick={() => handleTabClick('url')} className={clsx("flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-bold text-sm transition-all duration-300", activeTab === 'url' ? "bg-white shadow-sm text-indigo-700" : "text-slate-500 hover:text-slate-800 hover:bg-slate-200/50")}>
          <LinkIcon size={16} /> <span className="hidden sm:inline">Web URL</span><span className="sm:hidden">URL</span>
        </button>
      </div>

      <div className="p-6 md:p-8">
        
        {/* Dynamic Content Area */}
        <div className="min-h-[220px]">
          {activeTab === 'pdf' && (
              <div
                {...getRootProps()}
                className={twMerge(clsx(
                  "h-full relative overflow-hidden rounded-2xl border-2 border-dashed p-10 text-center cursor-pointer transition-all flex flex-col justify-center",
                  isDragActive ? "border-indigo-500 bg-indigo-50 scale-[1.01]" : "border-indigo-200 hover:border-indigo-500 bg-white hover:bg-indigo-50/50",
                  isUploading && "pointer-events-none opacity-60"
                ))}
              >
              <input {...getInputProps()} />
              {isUploading ? (
                <div className="flex flex-col items-center justify-center space-y-5 animate-pulse w-full max-w-md mx-auto">
                  <div className="flex gap-2">
                    <div className="w-16 h-16 bg-slate-200 rounded-2xl"></div>
                    <div className="flex flex-col justify-center gap-2">
                      <div className="w-32 h-4 bg-slate-200 rounded-full"></div>
                      <div className="w-24 h-3 bg-slate-200 rounded-full"></div>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100/50 text-indigo-700 rounded-full text-sm font-semibold border border-indigo-200">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    🤖 Groq AI (Llama 3) Dokümanı Okuyor ve Soruları Oluşturuyor...
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center space-y-4">
                  <div className={clsx("p-4 rounded-full transition-all duration-500", isDragActive ? "bg-indigo-100 text-indigo-600 scale-110" : "bg-white text-slate-400 group-hover:text-indigo-500 shadow-sm border border-slate-100")}>
                    <UploadCloud className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800">
                      {isDragActive ? 'Drop it here!' : 'Click to Upload or Drag and Drop'}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">Maximum file size 10MB (.pdf)</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'text' && (
            <div className="h-full animate-in fade-in duration-300">
              <textarea 
                value={textContent}
                onChange={(e) => setTextContent(e.target.value)}
                placeholder="Paste your text, notes, or code here to generate a quiz..."
                className="w-full h-[220px] p-4 rounded-2xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 resize-none outline-none transition-all text-slate-700 bg-slate-50/50 focus:bg-white"
              />
            </div>
          )}

          {activeTab === 'url' && (
            <div className="h-full flex flex-col justify-center animate-in fade-in duration-300">
              <label className="text-sm font-semibold text-slate-700 mb-2 block">Enter Website URL</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <LinkIcon size={18} className="text-slate-400" />
                </div>
                <input 
                  type="url" 
                  value={urlContent}
                  onChange={(e) => setUrlContent(e.target.value)}
                  placeholder="https://example.com/article"
                  className="w-full py-4 pl-11 pr-4 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-700 bg-slate-50/50 focus:bg-white"
                />
              </div>
              <p className="text-xs text-slate-500 mt-3">We will scrape the main content of this URL to generate your quiz.</p>
            </div>
          )}
        </div>

        {/* Settings Panel */}
        <div className="mt-8 pt-6 border-t border-slate-100">
          <div className="flex items-center gap-2 mb-4 text-slate-700 font-semibold text-sm">
            <Settings2 size={16} /> Customize Generation
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase mb-2 block">Difficulty</label>
                <div className="flex gap-2">
                  {['Easy', 'Medium', 'Hard'].map(level => (
                    <button key={level} onClick={() => setDifficulty(level)} className={clsx("px-5 py-2.5 rounded-xl text-sm font-bold border transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0", difficulty === level ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-500/20" : "bg-white border-slate-200 text-slate-500 hover:border-indigo-300 hover:bg-indigo-50")}>
                      {level}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase mb-2 block">Question Count</label>
                <div className="flex gap-2">
                  {['5', '10', '15'].map(num => (
                    <button key={num} onClick={() => setQCount(num)} className={clsx("px-5 py-2.5 rounded-xl text-sm font-bold border transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0", qCount === num ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-500/20" : "bg-white border-slate-200 text-slate-500 hover:border-indigo-300 hover:bg-indigo-50")}>
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase mb-2 block">Question Types</label>
              <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <label className="flex items-center gap-3 text-sm font-medium text-slate-700 cursor-pointer group">
                  <input type="checkbox" checked={types.mcq} onChange={(e) => setTypes({...types, mcq: e.target.checked})} className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 transition-all" />
                  Multiple Choice
                </label>
                <label className="flex items-center gap-3 text-sm font-medium text-slate-700 cursor-pointer group">
                  <input type="checkbox" checked={types.code} onChange={(e) => setTypes({...types, code: e.target.checked})} className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 transition-all" />
                  Code / SQL Practice
                </label>
                <label className="flex items-center gap-3 text-sm font-medium text-slate-700 cursor-pointer group">
                  <input type="checkbox" checked={types.tf} onChange={(e) => setTypes({...types, tf: e.target.checked})} className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 transition-all" />
                  True/False
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <div className="mt-8">
          <button 
            disabled={isUploading || (activeTab === 'pdf' && false)}
            onClick={handleGenerate}
            className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:shadow-indigo-500/40 hover:-translate-y-0.5 disabled:from-slate-300 disabled:to-slate-400 disabled:shadow-none disabled:translate-y-0 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-indigo-500/20 active:translate-y-0"
          >
            {isUploading ? (
              <><Loader2 className="animate-spin" size={20} /> Processing Document...</>
            ) : (
              <><Sparkles size={20} /> Generate Quiz</>
            )}
          </button>
          <p className="text-center text-xs text-slate-400 mt-3 flex items-center justify-center gap-1">
            By generating, you agree to our Terms of Service.
          </p>
        </div>
      </div>
    </div>
  );
}
