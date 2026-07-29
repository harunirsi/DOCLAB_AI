'use client';

import { PlayCircle, Star, BookOpen, CheckCircle, ChevronDown, Rocket, Code2, GraduationCap, Target, BrainCircuit, Heart, BarChart3, Database, ArrowRight, MessageSquare, Quote } from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';
import Link from 'next/link';

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="relative w-full min-h-screen bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Background noise and gradients */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.015] pointer-events-none mix-blend-overlay"></div>
      <div className="absolute top-0 w-full h-[1000px] bg-gradient-to-b from-indigo-50 via-white to-transparent pointer-events-none -z-10"></div>
      
      {/* SECTION 1: HERO & TAMAMLANMIŞ CANLI MOCKUP SECTION */}
      <section className="pt-28 pb-20 w-full relative z-10 flex flex-col items-center text-center overflow-hidden border-b border-slate-200/50">
        
        {/* YUMUŞAK RENK KÜRELERİ (GRADIENT ORBS BACKGROUND) */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none opacity-40">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[70%] rounded-full bg-indigo-300 blur-[120px] animate-blob"></div>
          <div className="absolute top-[10%] right-[-10%] w-[45%] h-[60%] rounded-full bg-cyan-300 blur-[120px] animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[60%] rounded-full bg-fuchsia-300 blur-[120px] animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 flex flex-col items-center w-full">

        {/* Floating Badges */}
        <div className="absolute top-1/4 left-4 lg:left-12 hidden md:flex items-center gap-2 bg-white/90 backdrop-blur-md shadow-lg border border-slate-200/80 rounded-xl p-2 px-4 text-xs animate-bounce z-20 font-bold text-slate-700">
          📄 C# & SQL Docs
        </div>
        <div className="absolute top-1/3 right-4 lg:right-12 hidden md:flex items-center gap-2 bg-white/90 backdrop-blur-md shadow-lg border border-slate-200/80 rounded-xl p-2.5 px-4 text-xs font-semibold text-slate-800 animate-bounce animation-delay-2000 z-20">
          🤖 AI Copilot & Monaco Sandbox
        </div>

        {/* Pill Badge */}
        <div className="mb-8 inline-flex items-center gap-2 bg-white/80 backdrop-blur-md border border-indigo-100/80 text-indigo-700 py-2 px-5 rounded-full text-sm font-semibold shadow-sm hover:shadow-md transition-shadow relative z-10">
          ✨ Yapay Zeka Destekli Sınav ve Kodlama Platformu
        </div>
        
        {/* Dev Başlık & Glow Efekti Kapsayıcısı */}
        <div className="relative w-full flex flex-col items-center justify-center">
          {/* Metin Arkası Dinamik Parlama (Text Aurora Glow) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] md:w-[800px] h-[350px] bg-gradient-to-r from-indigo-500/20 via-purple-500/15 to-cyan-500/20 blur-[80px] rounded-[100%] pointer-events-none -z-10 animate-pulse" style={{ animationDuration: '4s' }}></div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 leading-[1.1] max-w-5xl mb-6 tracking-tight relative z-10">
            Teknik Dokümanlarınızı <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500">
              İnteraktif Sınavlara Dönüştürün
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-600 max-w-3xl leading-relaxed mb-10 font-medium relative z-10">
            Karmaşık teknik dokümanlarınızı saniyeler içinde zengin pratik alanlarına dönüştürün. Yapay zeka ile otomatik testler çözün, Monaco Code Editor'da kod yazın ve kişisel asistanınızla anında geri bildirim alın.
          </p>
        </div>
        
        {/* Butonlar */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-16 w-full justify-center sm:w-auto">
          <Link href="/dashboard" className="bg-indigo-600 text-white hover:bg-indigo-700 px-8 py-4 rounded-xl font-bold text-lg w-full sm:w-auto text-center inline-flex items-center justify-center gap-2 shadow-xl shadow-indigo-600/20 transition-all hover:scale-105 active:scale-95">
            Ücretsiz Deneyin <ArrowRight size={20} />
          </Link>
          <a href="#how-it-works" className="bg-white border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 flex items-center justify-center gap-2 w-full sm:w-auto shadow-sm">
            <PlayCircle size={22} className="text-indigo-600" /> Nasıl Çalışır?
          </a>
        </div>

        {/* DEMO MOCKUP (Full width & height, no clipping) */}
        <div className="w-full max-w-6xl mt-4 rounded-2xl border border-slate-200/80 shadow-2xl shadow-indigo-900/10 bg-white overflow-hidden flex flex-col lg:flex-row relative text-left">
          
          {/* Top Bar (MacOS style) */}
          <div className="absolute top-0 left-0 w-full h-12 bg-slate-50 border-b border-slate-200 flex items-center px-4 gap-2 z-10">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-rose-400 border border-rose-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400 border border-amber-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-400 border border-emerald-500/50"></div>
            </div>
            <div className="mx-auto bg-white border border-slate-200 px-4 py-1.5 rounded-md text-xs font-bold text-slate-500 flex items-center gap-2 shadow-sm">
              <BookOpen size={14} className="text-indigo-500" /> doclab.ai/demo
            </div>
            <div className="w-12"></div>
          </div>

          {/* Sol Panel: Doküman */}
          <div className="w-full lg:w-5/12 bg-slate-50 p-8 pt-20 flex flex-col relative border-b lg:border-b-0 lg:border-r border-slate-200">
            <div className="flex items-center gap-3 mb-6 text-slate-800 font-bold text-lg border-b border-slate-200 pb-4">
              <Database size={22} className="text-indigo-600" /> csharp_sql_notes.pdf
            </div>
            
            <div className="space-y-8 pb-12">
               <div>
                  <h4 className="font-bold text-slate-800 text-lg mb-3">C# Async/Await Kavramları</h4>
                  <p className="text-slate-600 leading-relaxed bg-yellow-100/60 p-2 rounded-md inline-block border-l-4 border-yellow-400">
                    <span className="font-bold text-indigo-800">async</span> ve <span className="font-bold text-indigo-800">await</span> anahtar kelimeleri, C# dilinde asenkron programlamayı kolaylaştırarak uygulamanın kilitlenmesini önler.
                  </p>
                  <div className="h-2 w-full bg-slate-200 rounded mt-4"></div>
                  <div className="h-2 w-5/6 bg-slate-200 rounded mt-2"></div>
               </div>

               <div>
                  <h4 className="font-bold text-slate-800 text-lg mb-3">SQL Server & Entity Framework Core</h4>
                  <p className="text-slate-600 leading-relaxed">
                    Sorguların işlenirken I/O bekleme sürelerinde thread'in boşa çıkması için <span className="font-mono bg-indigo-100 text-indigo-900 px-1.5 py-0.5 rounded text-sm font-semibold">ToListAsync()</span> gibi asenkron EF Core metotları tercih edilmelidir.
                  </p>
                  <div className="h-2 w-4/5 bg-slate-200 rounded mt-4"></div>
                  <div className="h-2 w-3/4 bg-slate-200 rounded mt-2"></div>
               </div>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-50 to-transparent pointer-events-none"></div>
          </div>

          {/* Sağ Panel: Soru ve Kod Editörü */}
          <div className="w-full lg:w-7/12 bg-white flex flex-col relative pt-12">
            <div className="bg-slate-50 border-b border-slate-100 px-6 py-4 flex justify-between items-center">
              <div className="px-4 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-700 shadow-sm uppercase tracking-wider">Soru 4 / 10</div>
              <div className="px-4 py-1.5 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-lg text-sm font-bold flex items-center gap-2">
                <Code2 size={16} /> Kodlama & Test
              </div>
            </div>
            
            <div className="p-8 flex-1 bg-white">
              <h3 className="font-bold text-2xl text-slate-900 mb-8 leading-snug">Entity Framework Core'da asenkron veri çekmek için hangi metot kullanılmalıdır?</h3>
              
              {/* Yeşil Doğru Cevap Rozeti ve Şık */}
              <div className="p-5 mb-6 rounded-xl border-2 border-emerald-500 bg-emerald-50 text-emerald-900 text-base font-semibold flex items-center gap-4 shadow-sm ring-4 ring-emerald-500/10">
                <div className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center font-bold text-sm shadow-sm">B</div>
                ToListAsync()
                <CheckCircle size={24} className="text-emerald-600 ml-auto" />
              </div>

              {/* Altında Açıklama kutusu */}
              <div className="p-6 mb-8 rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-900 text-sm shadow-sm">
                <div className="flex items-center gap-2 font-bold mb-3 text-emerald-800 text-base">
                  <BrainCircuit size={20} className="text-emerald-600"/> Yapay Zeka Açıklaması
                </div>
                <p className="leading-relaxed text-emerald-800 text-base">
                  <strong className="font-bold">Doğru!</strong> Async-Await kullanarak yapılan sorgular I/O işlemi sürerken thread'i serbest bırakır ve uygulamanın ölçeklenebilirliğini artırır. Aşağıdaki editörde bu yapıyı test edebilirsiniz.
                </p>
              </div>

              {/* Dark Theme Monaco Code Editor Görünümü */}
              <div className="rounded-xl overflow-hidden bg-[#1e1e1e] border border-slate-700 shadow-2xl">
                <div className="flex items-center px-4 py-3 bg-[#2d2d2d] border-b border-slate-700 text-slate-300 text-sm font-mono gap-2">
                  <div className="flex gap-1.5 mr-4">
                     <div className="w-2.5 h-2.5 rounded-full bg-slate-500"></div>
                     <div className="w-2.5 h-2.5 rounded-full bg-slate-500"></div>
                     <div className="w-2.5 h-2.5 rounded-full bg-slate-500"></div>
                  </div>
                  <Code2 size={16} className="text-indigo-400" /> UserService.cs
                </div>
                <div className="p-5 font-mono text-sm leading-relaxed text-slate-300 overflow-x-auto">
                  <div className="flex mb-1">
                    <div className="w-8 text-slate-600 select-none text-right pr-4 border-r border-slate-700 mr-4">1</div>
                    <div className="whitespace-pre flex-1">
                      <div className="animate-typing" style={{ animationDelay: '0.5s' }}>
                        <span className="text-blue-400 font-semibold">public async</span> <span className="text-teal-300">Task</span>&lt;<span className="text-teal-300">List</span>&lt;<span className="text-teal-300">User</span>&gt;&gt; <span className="text-yellow-200">GetActiveUsersAsync</span>()
                      </div>
                    </div>
                  </div>
                  <div className="flex mb-1">
                    <div className="w-8 text-slate-600 select-none text-right pr-4 border-r border-slate-700 mr-4">2</div>
                    <div className="flex-1">
                      <div className="animate-typing" style={{ animationDelay: '1.3s' }}>&#123;</div>
                    </div>
                  </div>
                  <div className="flex bg-indigo-900/30 mb-1">
                    <div className="w-8 text-slate-500 select-none text-right pr-4 border-r border-slate-700 mr-4">3</div>
                    <div className="whitespace-pre flex-1">
                      <div className="animate-typing" style={{ animationDelay: '1.6s' }}>
                        {'    '}<span className="text-blue-400 font-semibold">return await</span> _context.Users
                      </div>
                    </div>
                  </div>
                  <div className="flex bg-indigo-900/30 mb-1">
                    <div className="w-8 text-slate-500 select-none text-right pr-4 border-r border-slate-700 mr-4">4</div>
                    <div className="whitespace-pre flex-1">
                      <div className="animate-typing" style={{ animationDelay: '2.1s' }}>
                        {'        '}.<span className="text-yellow-200">Where</span>(u =&gt; u.IsActive)
                      </div>
                    </div>
                  </div>
                  <div className="flex bg-indigo-900/30 border-l-2 border-indigo-500 mb-1">
                    <div className="w-8 text-indigo-400 font-bold select-none text-right pr-4 border-r border-slate-700 mr-4">5</div>
                    <div className="whitespace-pre flex-1">
                      <div className="animate-typing" style={{ animationDelay: '2.6s' }}>
                        {'        '}.<span className="text-yellow-200">ToListAsync</span>(); <span className="text-emerald-400 opacity-80">// Doğru kullanım</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex">
                    <div className="w-8 text-slate-600 select-none text-right pr-4 border-r border-slate-700 mr-4">6</div>
                    <div className="flex-1">
                      <div className="animate-typing" style={{ animationDelay: '3.4s' }}>&#125;</div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
        </div>
      </section>

      {/* SECTION 2: ÖZELLİKLER GRİDİ (FEATURES - 3 Columns) */}
      <section id="features" className="py-24 bg-white px-4 sm:px-6 lg:px-8 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Teknik Sınavlara Hazırlanmanın En Akıllı Yolu</h2>
            <p className="text-slate-600 text-xl max-w-2xl mx-auto font-medium">Sadece okuyarak öğrenmeyin. Yapay zeka ile dokümanlarınızı interaktif pratik alanlarına dönüştürün.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-10 hover:-translate-y-2 transition-transform duration-300 shadow-xl shadow-slate-200/50">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-8 shadow-sm">
                <span className="text-3xl">📝</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">AI Destekli Soru Üreteci</h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                Metin ve PDF'lerden anında çoktan seçmeli testler oluşturun. En zorlu akademik ve teknik metinlerden bile kaliteli sorular çıkarır.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-indigo-600 text-white border border-indigo-700 rounded-3xl p-10 hover:-translate-y-2 transition-transform duration-300 shadow-2xl shadow-indigo-600/30">
              <div className="w-16 h-16 bg-white/20 text-white rounded-2xl flex items-center justify-center mb-8 shadow-sm backdrop-blur-sm">
                <span className="text-3xl">💻</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Monaco Kod & SQL Sandbox</h3>
              <p className="text-indigo-100 text-lg leading-relaxed">
                Teorik bilginizi C#, Java, Python veya SQL kodlama alanında pratik edin. Tarayıcınızda VS Code deneyimiyle testleri çözün.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-10 hover:-translate-y-2 transition-transform duration-300 shadow-xl shadow-slate-200/50">
              <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mb-8 shadow-sm">
                <span className="text-3xl">📊</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Akıllı Zayıf Nokta Analizi</h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                Yanlış yaptığınız konuları tespit edin ve detaylı AI açıklamalarıyla öğrenin. Gelişim grafiğinizle başarıya odaklanın.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: NASIL ÇALIŞIR? (HOW IT WORKS - 3 Steps) */}
      <section id="how-it-works" className="py-24 bg-slate-900 text-white px-4 sm:px-6 lg:px-8 overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] mix-blend-overlay"></div>
        
        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-20 tracking-tight">Nasıl Çalışır?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8 relative">
            {/* Bağlantı Çizgisi */}
            <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-1 bg-gradient-to-r from-indigo-900 via-indigo-500 to-indigo-900 w-2/3 mx-auto -z-10 rounded-full"></div>
            
            {/* Step 1 */}
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-3xl bg-slate-800 border-4 border-slate-700 shadow-2xl flex items-center justify-center mb-8 relative transform rotate-3 hover:rotate-0 transition-transform">
                <div className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-indigo-500 text-white font-bold flex items-center justify-center text-xl shadow-lg border-2 border-slate-900">1</div>
                <BookOpen size={48} className="text-indigo-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Dokümanını Sürükle & Bırak</h3>
              <p className="text-slate-400 text-lg max-w-sm">PDF, TXT veya kod notlarını yükle. Tüm teknik formatları ve dilleri başarıyla okuruz.</p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-3xl bg-slate-800 border-4 border-slate-700 shadow-2xl flex items-center justify-center mb-8 relative transform -rotate-3 hover:rotate-0 transition-transform">
                <div className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-indigo-500 text-white font-bold flex items-center justify-center text-xl shadow-lg border-2 border-slate-900">2</div>
                <BrainCircuit size={48} className="text-indigo-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Gemini AI Saniyeler İçinde Analiz Etsin</h3>
              <p className="text-slate-400 text-lg max-w-sm">Soru tiplerini, zorluk seviyesini ve programlama dilini sen belirle. AI anında soruları çıkarsın.</p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-3xl bg-slate-800 border-4 border-slate-700 shadow-2xl flex items-center justify-center mb-8 relative transform rotate-3 hover:rotate-0 transition-transform">
                <div className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-indigo-500 text-white font-bold flex items-center justify-center text-xl shadow-lg border-2 border-slate-900">3</div>
                <Target size={48} className="text-indigo-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Sınavı Çöz & Kod Yaz</h3>
              <p className="text-slate-400 text-lg max-w-sm">Anında dönüt al, kod editöründe pratik yap ve kendini sınavlarına kusursuz hazırla.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: KULLANICI YORUMLARI & SOSYAL KANIT (TESTIMONIALS) */}
      <section className="py-24 bg-indigo-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-6">Öğrencilerin ve Geliştiricilerin Tercihi</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Testimonial 1 */}
            <div className="bg-white p-10 rounded-3xl shadow-xl shadow-indigo-900/5 relative">
              <Quote size={40} className="text-indigo-100 absolute top-8 right-8" />
              <div className="flex gap-1 text-amber-400 mb-6">
                {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="currentColor" />)}
              </div>
              <p className="text-slate-700 text-xl font-medium leading-relaxed mb-8 italic">
                "C# ve SQL final sınavlarıma hazırlıkta vazgeçilmezim oldu. PDF notlarımı atıyorum, bana kod yazdırarak test ediyor. Harika bir deneyim!"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xl">A</div>
                <div>
                  <h4 className="font-bold text-slate-900">Ahmet K.</h4>
                  <p className="text-slate-500 text-sm">Yazılım Mühendisliği Öğrencisi</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white p-10 rounded-3xl shadow-xl shadow-indigo-900/5 relative">
              <Quote size={40} className="text-indigo-100 absolute top-8 right-8" />
              <div className="flex gap-1 text-amber-400 mb-6">
                {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="currentColor" />)}
              </div>
              <p className="text-slate-700 text-xl font-medium leading-relaxed mb-8 italic">
                "Şirket içi eğitim dokümanlarımızı hızlıca sınav formatına soktuk. Özellikle Monaco Editor entegrasyonu sayesinde teknik eğitimlerimiz çok daha verimli geçiyor."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold text-xl">S</div>
                <div>
                  <h4 className="font-bold text-slate-900">Selin Y.</h4>
                  <p className="text-slate-500 text-sm">Senior Backend Developer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: SIKÇA SORULAN SORULAR (FAQ ACCORDION) */}
      <section id="faq" className="py-24 bg-white px-4 sm:px-6 lg:px-8 border-t border-slate-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-black text-slate-900 text-center mb-16 tracking-tight">Sıkça Sorulan Sorular</h2>
          
          <div className="space-y-4">
            {[
              { q: "DocLab AI ücretsiz mi?", a: "Evet! DocLab AI'ın temel özellikleri (aylık belirli döküman yükleme ve soru üretme sınırı ile) tamamen ücretsizdir. Daha yüksek kapasite için premium paketlerimiz mevcuttur." },
              { q: "Hangi dosya formatlarını ve programlama dillerini destekliyorsunuz?", a: "Şu anda PDF, TXT (metin yapıştırma) dosyalarını destekliyoruz. Kodlama ve soru üretimi için C#, Java, Python, JavaScript, TypeScript, ve SQL dilleri yüksek doğrulukla desteklenmektedir." },
              { q: "Kodlama sorularını tarayıcıda çalıştırabilir miyim?", a: "Kesinlikle! Entegre Monaco Code Editor (VS Code'un çekirdeği) sayesinde kodlama sorularını doğrudan tarayıcınızda yazabilir ve anında yapay zeka geri bildirimi alabilirsiniz." }
            ].map((faq, index) => (
              <div key={index} className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <button 
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center font-bold text-lg text-slate-800 hover:text-indigo-600 transition-colors"
                >
                  {faq.q}
                  <ChevronDown size={24} className={clsx("text-slate-400 transition-transform duration-300", openFaq === index && "rotate-180 text-indigo-600")} />
                </button>
                <div className={clsx("px-8 overflow-hidden transition-all duration-300 ease-in-out", openFaq === index ? "max-h-40 pb-6 opacity-100" : "max-h-0 opacity-0")}>
                  <p className="text-slate-600 text-lg leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: PROFESYONEL FOOTER */}
      <footer className="bg-slate-950 pt-20 pb-10 px-4 sm:px-6 lg:px-8 text-slate-400 border-t border-slate-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="flex items-center gap-3 font-extrabold text-2xl text-white">
            <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-600/20">
              <BookOpen size={24} className="text-white" />
            </div>
            <span className="tracking-tight">DocLab<span className="text-indigo-400">.ai</span></span>
          </div>
          
          <div className="flex gap-8 text-base font-semibold">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800/50 text-center flex flex-col sm:flex-row justify-center items-center gap-2 text-sm font-medium">
          <span>&copy; 2026 DocLab AI. Tüm hakları saklıdır.</span>
          <span className="hidden sm:inline">|</span>
          <span>Built with <Heart size={14} className="text-rose-500 inline mx-1 fill-rose-500 animate-pulse"/> for better technical learning.</span>
        </div>
      </footer>

    </div>
  );
}
