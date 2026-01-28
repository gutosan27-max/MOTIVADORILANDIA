
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  Trophy, 
  Target, 
  Flame, 
  Calendar, 
  ChevronRight, 
  BookOpen, 
  TrendingUp, 
  MessageSquare,
  X,
  Send,
  Sparkles
} from 'lucide-react';
import { Level, Mission, UserStats, Message } from './types';
import { MISSIONS, MOTIVATIONAL_PHRASES, LEVEL_THRESHOLDS } from './constants';
import { MissionProgress } from './components/MissionProgress';
import { LevelBadge } from './components/LevelBadge';
import { PointsChart } from './components/PointsChart';
import { getDailyCoachMessage, chatWithMentor } from './services/geminiService';

const App: React.FC = () => {
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('liberdade_stats');
    if (saved) return JSON.parse(saved);
    return {
      points: 0,
      streak: 0,
      completedDays: [],
      level: Level.INICIANTE,
      lastCompletedDate: null
    };
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'mission' | 'coach'>('dashboard');
  const [showConfetti, setShowConfetti] = useState(false);
  const [coachMsg, setCoachMsg] = useState<string>("");
  const [isChatting, setIsChatting] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const [isSending, setIsSending] = useState(false);

  // Persistence
  useEffect(() => {
    localStorage.setItem('liberdade_stats', JSON.stringify(stats));
  }, [stats]);

  // Daily Phrase
  const dailyPhrase = useMemo(() => {
    const today = new Date().getDate();
    return MOTIVATIONAL_PHRASES[today % MOTIVATIONAL_PHRASES.length];
  }, []);

  // Today's Mission
  const nextMissionDay = stats.completedDays.length > 0 
    ? Math.max(...stats.completedDays) + 1 
    : 1;
  const currentMission = MISSIONS.find(m => m.day === nextMissionDay) || MISSIONS[0];

  useEffect(() => {
    if (activeTab === 'mission') {
      getDailyCoachMessage(currentMission.title, stats.level).then(setCoachMsg);
    }
  }, [activeTab, currentMission, stats.level]);

  const handleCompleteMission = () => {
    const today = new Date().toISOString().split('T')[0];
    
    // Points calculation
    const newPoints = stats.points + 
      currentMission.points.foco + 
      currentMission.points.acao + 
      currentMission.points.execucao + 
      currentMission.points.consistencia;

    // Level check
    let newLevel = Level.INICIANTE;
    for (const threshold of LEVEL_THRESHOLDS) {
      if (newPoints >= threshold.min) {
        newLevel = threshold.level;
      }
    }

    // Streak check
    let newStreak = stats.streak;
    if (stats.lastCompletedDate) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];
      if (stats.lastCompletedDate === yesterdayStr) {
        newStreak += 1;
      } else if (stats.lastCompletedDate !== today) {
        newStreak = 1;
      }
    } else {
      newStreak = 1;
    }

    setStats(prev => ({
      ...prev,
      points: newPoints,
      level: newLevel,
      streak: newStreak,
      completedDays: [...prev.completedDays, currentMission.day],
      lastCompletedDate: today
    }));

    setShowConfetti(true);
    setTimeout(() => {
        setShowConfetti(false);
        setActiveTab('dashboard');
    }, 3000);
  };

  const handleSendMessage = async () => {
    if (!chatInput.trim() || isSending) return;
    
    const userMsg: Message = { role: 'user', text: chatInput };
    setChatHistory(prev => [...prev, userMsg]);
    setChatInput("");
    setIsSending(true);

    const response = await chatWithMentor(chatHistory, chatInput);
    
    const modelMsg: Message = { role: 'model', text: response };
    setChatHistory(prev => [...prev, modelMsg]);
    setIsSending(false);
  };

  const categoryDistribution = useMemo(() => {
      const dist = { foco: 0, acao: 0, execucao: 0, consistencia: 0 };
      stats.completedDays.forEach(dayId => {
          const mission = MISSIONS.find(m => m.day === dayId);
          if (mission) {
              dist.foco += mission.points.foco;
              dist.acao += mission.points.acao;
              dist.execucao += mission.points.execucao;
              dist.consistencia += mission.points.consistencia;
          }
      });
      return dist;
  }, [stats.completedDays]);

  return (
    <div className="min-h-screen max-w-md mx-auto relative flex flex-col pb-20 overflow-x-hidden">
      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-1/3 bg-gradient-to-b from-blue-900/30 to-transparent -z-10" />
      <div className="fixed top-20 right-[-10%] w-64 h-64 bg-yellow-500/5 rounded-full blur-3xl -z-10" />

      {/* Header */}
      <header className="p-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tighter uppercase italic">
            Código da <span className="text-yellow-500">Liberdade</span>
          </h1>
          <p className="text-slate-400 text-xs font-medium uppercase tracking-widest mt-1">Desafio 30 Dias</p>
        </div>
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-1 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
            <span className="text-white font-bold text-sm">{stats.streak}d</span>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="px-6 flex-grow">
        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Phrase Card */}
            <div className="glass p-6 rounded-3xl relative overflow-hidden group">
              <Sparkles className="absolute -top-4 -right-4 w-24 h-24 text-yellow-500/10 rotate-12" />
              <p className="text-lg font-semibold italic text-slate-200 leading-relaxed relative z-10">
                "{dailyPhrase}"
              </p>
              <button 
                onClick={() => setActiveTab('mission')}
                className="mt-6 w-full py-4 bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-black rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-[0_4px_20px_rgba(234,179,8,0.3)]"
              >
                COMEÇAR MINHA VITÓRIA <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Level & Stats Grid */}
            <LevelBadge points={stats.points} currentLevel={stats.level} />

            <div className="grid grid-cols-2 gap-4">
              <div className="glass p-4 rounded-2xl">
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase mb-1">
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                  Total Pontos
                </div>
                <div className="text-2xl font-black text-white">{stats.points}</div>
              </div>
              <div className="glass p-4 rounded-2xl">
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase mb-1">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  Concluídos
                </div>
                <div className="text-2xl font-black text-white">{stats.completedDays.length}/30</div>
              </div>
            </div>

            {/* Mission Tracker */}
            <div>
              <h3 className="text-slate-400 text-xs font-black uppercase tracking-widest mb-4">Progresso do Dono</h3>
              <MissionProgress total={30} completed={stats.completedDays} />
            </div>

            {/* Point Analysis */}
            <div className="glass p-6 rounded-3xl">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-yellow-500" /> Painel de Atributos
              </h3>
              <PointsChart data={categoryDistribution} />
            </div>

            {/* Book Section */}
            <div className="bg-gradient-to-r from-blue-900 to-indigo-900 p-6 rounded-3xl border border-blue-700/50 flex items-center gap-4">
               <BookOpen className="w-12 h-12 text-blue-300 opacity-50" />
               <div>
                 <p className="text-sm font-bold text-white leading-tight">Quer ir além do app?</p>
                 <p className="text-xs text-blue-200 mt-1">Desbloqueie todos os segredos no livro completo.</p>
                 <button className="mt-2 text-xs font-black text-yellow-400 uppercase tracking-tighter">Comprar o Código &rarr;</button>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'mission' && (
          <div className="space-y-6 animate-in zoom-in-95 duration-300">
            <div className="flex items-center gap-2">
              <button onClick={() => setActiveTab('dashboard')} className="p-2 glass rounded-full">
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <h2 className="text-xl font-bold">Dia {currentMission.day}: {currentMission.title}</h2>
            </div>

            <div className="glass p-8 rounded-[2rem] border-t-8 border-yellow-500">
              <div className="bg-yellow-500/10 text-yellow-500 text-[10px] font-black px-3 py-1 rounded-full w-fit mb-4 uppercase tracking-widest">
                Categoria: {currentMission.category}
              </div>
              <p className="text-xl font-medium text-slate-200 leading-relaxed mb-8">
                {currentMission.description}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Recompensas:</span>
                  <div className="flex flex-wrap gap-2">
                    {currentMission.points.foco > 0 && <span className="bg-blue-500/20 text-blue-400 text-[10px] px-2 py-0.5 rounded-md">+{currentMission.points.foco} Foco</span>}
                    {currentMission.points.acao > 0 && <span className="bg-red-500/20 text-red-400 text-[10px] px-2 py-0.5 rounded-md">+{currentMission.points.acao} Ação</span>}
                    {currentMission.points.execucao > 0 && <span className="bg-emerald-500/20 text-emerald-400 text-[10px] px-2 py-0.5 rounded-md">+{currentMission.points.execucao} Execução</span>}
                  </div>
                </div>
              </div>

              {coachMsg && (
                <div className="mb-8 p-4 bg-slate-800/50 rounded-2xl border border-slate-700 italic text-sm text-slate-300 flex gap-3">
                  <div className="w-10 h-10 bg-yellow-500 rounded-full flex-shrink-0 flex items-center justify-center font-black text-slate-900 shadow-lg">M</div>
                  <p>"{coachMsg}"</p>
                </div>
              )}

              <button 
                onClick={handleCompleteMission}
                className="w-full py-5 bg-emerald-500 hover:bg-emerald-400 text-white font-black rounded-3xl shadow-[0_10px_30px_rgba(16,185,129,0.3)] transition-all active:scale-95 text-lg"
              >
                EU EXECUTREI! ✅
              </button>
            </div>
          </div>
        )}

        {activeTab === 'coach' && (
          <div className="flex flex-col h-[calc(100vh-180px)] animate-in slide-in-from-right duration-300">
            <div className="flex-grow overflow-y-auto space-y-4 pr-2 custom-scrollbar">
               {chatHistory.length === 0 && (
                 <div className="text-center mt-10">
                    <div className="w-20 h-20 bg-yellow-500 rounded-full mx-auto flex items-center justify-center mb-4 shadow-xl">
                       <MessageSquare className="w-10 h-10 text-slate-900" />
                    </div>
                    <h3 className="text-xl font-bold">Mentor do Topo</h3>
                    <p className="text-slate-400 text-sm mt-2 px-6 italic">"A dúvida é o câncer da execução. Me pergunte qualquer coisa para avançar hoje."</p>
                 </div>
               )}
               {chatHistory.map((msg, i) => (
                 <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                   <div className={`max-w-[85%] p-4 rounded-2xl text-sm ${
                     msg.role === 'user' 
                       ? 'bg-blue-600 text-white rounded-tr-none' 
                       : 'glass text-slate-200 rounded-tl-none border-l-2 border-yellow-500'
                   }`}>
                     {msg.text}
                   </div>
                 </div>
               ))}
               {isSending && (
                 <div className="flex justify-start">
                   <div className="glass p-4 rounded-2xl rounded-tl-none animate-pulse text-slate-400 text-sm">
                     O Mentor está analisando sua conduta...
                   </div>
                 </div>
               )}
            </div>

            <div className="mt-4 flex gap-2">
              <input 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Dúvida sobre hoje?"
                className="flex-grow glass rounded-2xl px-4 py-3 outline-none focus:ring-1 ring-yellow-500"
              />
              <button 
                onClick={handleSendMessage}
                disabled={isSending}
                className="bg-yellow-500 p-3 rounded-2xl text-slate-900 disabled:opacity-50"
              >
                <Send className="w-6 h-6" />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Nav */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto h-20 glass border-t border-slate-700/50 flex justify-around items-center px-6 z-50 rounded-t-3xl shadow-2xl">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'dashboard' ? 'text-yellow-500' : 'text-slate-500'}`}
        >
          <Target className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Painel</span>
        </button>
        <button 
          onClick={() => setActiveTab('mission')}
          className={`relative group flex flex-col items-center gap-1 transition-all ${activeTab === 'mission' ? 'text-yellow-500' : 'text-slate-500'}`}
        >
          <div className={`absolute -top-12 w-14 h-14 rounded-full flex items-center justify-center transition-all ${activeTab === 'mission' ? 'bg-yellow-500 text-slate-900 shadow-[0_0_20px_rgba(234,179,8,0.4)]' : 'bg-slate-800 text-slate-400 shadow-lg'}`}>
            <Flame className="w-8 h-8" />
          </div>
          <span className="text-[10px] font-bold uppercase mt-6">Missão</span>
        </button>
        <button 
          onClick={() => setActiveTab('coach')}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'coach' ? 'text-yellow-500' : 'text-slate-500'}`}
        >
          <MessageSquare className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Mentor</span>
        </button>
      </nav>

      {/* Confetti / Success Modal */}
      {showConfetti && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-10 bg-slate-950/90 backdrop-blur-sm animate-in fade-in duration-500">
           <div className="text-center animate-bounce">
              <div className="w-32 h-32 bg-yellow-500 rounded-full mx-auto flex items-center justify-center shadow-[0_0_50px_rgba(234,179,8,0.8)]">
                <Trophy className="w-16 h-16 text-slate-900" />
              </div>
              <h2 className="text-4xl font-black mt-8 text-white tracking-tighter italic">VITÓRIA!</h2>
              <p className="text-yellow-500 font-bold uppercase tracking-widest mt-2">Você concluiu o Dia {currentMission.day}</p>
              <p className="text-slate-400 mt-4 max-w-[200px] mx-auto text-sm italic">"Mais um passo em direção à sua liberdade."</p>
           </div>
        </div>
      )}
    </div>
  );
};

export default App;
