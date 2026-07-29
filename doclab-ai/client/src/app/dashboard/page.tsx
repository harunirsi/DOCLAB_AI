'use client';

import { useEffect, useState } from 'react';
import FileUploader from '../../components/FileUploader';
import { useRouter } from 'next/navigation';
import { Clock, History, FileText, CheckCircle2, ChevronRight, LayoutDashboard, BrainCircuit, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { UserButton, useAuth } from '@clerk/nextjs';
import { fetchUserHistory } from '../../services/api';

export default function DashboardPage() {
  const router = useRouter();
  const { getToken } = useAuth();
  
  const [recentLabs, setRecentLabs] = useState<any[]>([]);
  const [weeklyCount, setWeeklyCount] = useState(0);
  const [avgScore, setAvgScore] = useState<string>('N/A');
  const [loadingHistory, setLoadingHistory] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const token = await getToken();
      if (!token) return;
      const docs = await fetchUserHistory(token) as any[];
      
      let allLabs: any[] = [];
      docs.forEach(d => {
        if (d.labs) {
          allLabs.push(...d.labs);
        }
      });
      
      // Sort by createdAt desc
      allLabs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setRecentLabs(allLabs.slice(0, 2));
      
      // Weekly count
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      const weeklyLabs = allLabs.filter(l => new Date(l.createdAt) >= oneWeekAgo);
      setWeeklyCount(weeklyLabs.length);
      
      // Average Score
      let totalScore = 0;
      let scoreCount = 0;
      allLabs.forEach(l => {
        if (l.userProgress && l.userProgress.length > 0) {
          totalScore += l.userProgress[0].score;
          scoreCount++;
        }
      });
      
      if (scoreCount > 0) {
        const avg = Math.round(totalScore / scoreCount);
        if (avg >= 90) setAvgScore('A+');
        else if (avg >= 80) setAvgScore('A');
        else if (avg >= 70) setAvgScore('B');
        else if (avg >= 60) setAvgScore('C');
        else setAvgScore('D');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingHistory(false);
    }
  };

  const handleSuccess = (labId: string) => {
    router.push(`/labs/${labId}`);
  };

  const getTimeAgo = (dateStr: string) => {
    const diffMs = new Date().getTime() - new Date(dateStr).getTime();
    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
    if (diffHrs < 1) return 'Just now';
    if (diffHrs < 24) return `${diffHrs} hrs ago`;
    return `${Math.floor(diffHrs / 24)} days ago`;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <nav className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-slate-900 group">
            <div className="bg-indigo-600 p-1.5 rounded-md text-white group-hover:bg-indigo-700 transition-colors">
              <LayoutDashboard size={18} />
            </div>
            <span className="tracking-tight">Dashboard</span>
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <UserButton afterSignOutUrl="/" />
        </div>
      </nav>

      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row gap-8 mt-4">
        <div className="w-full lg:w-80 flex flex-col gap-6">
          <div className="bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300">
            <div className="flex items-center gap-2 font-bold text-slate-800 mb-6">
              <History size={18} className="text-indigo-600"/> Recent Quizzes
            </div>
            
            <div className="space-y-3">
              {loadingHistory ? (
                <div className="flex items-center justify-center p-4">
                  <Loader2 className="animate-spin text-indigo-500" />
                </div>
              ) : recentLabs.length > 0 ? (
                recentLabs.map(lab => {
                  const score = lab.userProgress?.[0]?.score;
                  return (
                    <Link key={lab.id} href={`/labs/${lab.id}`} className="block p-3 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-indigo-200 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 group">
                      <div className="font-semibold text-sm text-slate-800 group-hover:text-indigo-700 mb-1 line-clamp-1">{lab.title}</div>
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="flex items-center gap-1"><Clock size={12}/> {getTimeAgo(lab.createdAt)}</span>
                        {score !== undefined && (
                          <span className={`px-2 py-0.5 rounded-md font-medium text-[10px] ${score >= 70 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>Score: {score}%</span>
                        )}
                      </div>
                    </Link>
                  );
                })
              ) : (
                <div className="text-sm text-slate-500 text-center py-2">No quizzes generated yet.</div>
              )}
            </div>
            
            <Link href="/history" className="w-full mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center justify-center gap-1 hover:bg-indigo-50 py-2 rounded-xl transition-all duration-300">
              View All History <ChevronRight size={16}/>
            </Link>
          </div>
          
          <div className="bg-gradient-to-br from-indigo-600 to-violet-700 text-white border border-indigo-700/50 rounded-2xl p-5 shadow-lg shadow-indigo-600/20 hover:-translate-y-0.5 transition-all duration-300">
             <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><BrainCircuit size={20}/> You're on fire!</h3>
             <p className="text-indigo-100 text-sm mb-4">You've generated {weeklyCount} quizzes this week. Keep up the good work.</p>
             <div className="bg-white/10 rounded-xl p-3 flex justify-between items-center">
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-200">Total Score</span>
                <span className="font-black text-xl">{avgScore}</span>
             </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Create New Lab</h1>
            <p className="text-slate-600">Upload a document or paste text to generate your next practice session.</p>
          </div>
          
          <FileUploader onSuccess={handleSuccess} />
        </div>
      </div>
    </div>
  );
}
