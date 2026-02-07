import React from 'react';
import { useLiveLeaderboard } from '../hooks/useLiveLeaderboard';
import { Trophy, Medal, Crown, Sparkles, TrendingUp, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TvDashboard() {
  const { leaderboard } = useLiveLeaderboard(3000);

  // Pisahkan Top 3 dan Sisanya
  const top3 = leaderboard.slice(0, 3);
  const others = leaderboard.slice(3);

  // Helper Style (sama seperti sebelumnya)
  const getRankStyle = (index) => {
    if (index === 0) return { 
      color: "text-yellow-400", 
      bg: "bg-gradient-to-b from-yellow-500/20 to-yellow-600/5 border-yellow-500/50",
      shadow: "shadow-[0_0_50px_rgba(234,179,8,0.2)]",
      icon: <Crown size={40} className="text-yellow-400 mb-2 drop-shadow-md animate-bounce" />
    };
    if (index === 1) return { 
      color: "text-slate-300", 
      bg: "bg-slate-800/40 border-slate-400/30",
      shadow: "shadow-[0_0_30px_rgba(148,163,184,0.1)]",
      icon: <Medal size={32} className="text-slate-300 mb-2" />
    };
    if (index === 2) return { 
      color: "text-amber-600", 
      bg: "bg-orange-900/20 border-orange-700/30",
      shadow: "shadow-[0_0_30px_rgba(180,83,9,0.1)]",
      icon: <Medal size={32} className="text-amber-700 mb-2" />
    };
    return {};
  };

  return (
    <div className="relative h-screen w-full bg-slate-950 text-white flex flex-col p-8 overflow-hidden font-sans selection:bg-cyan-500/30">
      
      {/* --- Background Ambient --- */}
      <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[150px] animate-pulse" />
      <div className="absolute bottom-[-20%] right-[20%] w-[600px] h-[600px] bg-cyan-600/20 rounded-full blur-[150px]" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>

      {/* --- HEADER --- */}
      <header className="relative z-10 flex justify-between items-end mb-6 border-b border-white/10 pb-4 h-[10%]">
        <div>
          <h1 className="text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-slate-400">
            LEADERBOARD
          </h1>
          <p className="text-slate-400 text-lg mt-1 flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
            </span>
            Live Updates from Expo Venue
          </p>
        </div>
        <div className="bg-slate-900/50 backdrop-blur border border-white/10 px-6 py-2 rounded-xl flex items-center gap-3">
            <div className="text-right">
                <div className="text-xs text-slate-500 font-bold uppercase">Total Players</div>
                <div className="text-2xl font-mono font-bold text-white">{leaderboard.length}</div>
            </div>
            <div className="h-8 w-[1px] bg-white/10 mx-2"></div>
            <Users className="text-cyan-400" />
        </div>
      </header>

      {/* --- MAIN CONTENT AREA --- */}
      <div className="relative z-10 flex-1 flex flex-col gap-6 h-[90%]">
        
        {/* TOP SECTION: THE PODIUM (Top 3) - Fixed Height */}
        <div className="h-[40%] w-full grid grid-cols-3 gap-6 items-end justify-center px-12">
           <PodiumCard user={top3[1]} rank={2} style={getRankStyle(1)} />
           <PodiumCard user={top3[0]} rank={1} style={getRankStyle(0)} isCenter={true} />
           <PodiumCard user={top3[2]} rank={3} style={getRankStyle(2)} />
        </div>

        {/* BOTTOM SECTION: LIST TABLE (Rank 4+) - Flex Grow */}
        <div className="flex-1 bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden flex flex-col shadow-2xl">
            
            {/* Table Header */}
            <div className="flex items-center px-8 py-4 bg-slate-950/50 border-b border-white/5 text-xs font-bold text-slate-500 uppercase tracking-widest">
                <div className="w-16 text-center">#</div>
                <div className="flex-1 px-4">Player Name</div>
                <div className="w-32 text-right">Score</div>
            </div>

            {/* Scrollable List Area */}
            <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent p-2">
                <AnimatePresence>
                    {others.map((user, i) => (
                        <motion.div
                            key={user.id}
                            layoutId={user.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="group flex items-center px-6 py-3 mb-1 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5"
                        >
                            {/* Rank Number */}
                            <div className="w-16 text-center">
                                <span className="bg-slate-800 text-slate-400 font-mono font-bold px-2 py-1 rounded text-sm group-hover:bg-cyan-500/20 group-hover:text-cyan-400 transition-colors">
                                    #{i + 4}
                                </span>
                            </div>

                            {/* Player Info */}
                            <div className="flex-1 px-4 flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300">
                                    {user.username.charAt(0).toUpperCase()}
                                </div>
                                <span className="text-lg font-semibold text-slate-200 group-hover:text-white truncate">
                                    {user.username}
                                </span>
                            </div>

                            {/* Score */}
                            <div className="w-32 text-right">
                                <span className="font-mono font-bold text-xl text-cyan-500 group-hover:text-cyan-300 drop-shadow-sm">
                                    {user.score}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
                
                {others.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-slate-600 gap-2">
                        <TrendingUp size={32} className="opacity-50" />
                        <span className="italic">Menunggu penantang baru...</span>
                    </div>
                )}
            </div>
            
            {/* Visual Footer Gradient (agar list tidak terpotong kasar di bawah) */}
            <div className="h-6 bg-gradient-to-t from-slate-900/80 to-transparent pointer-events-none absolute bottom-0 w-full" />
        </div>

      </div>
    </div>
  );
}

// Sub-component Podium (Tidak berubah, hanya styling adjustment)
function PodiumCard({ user, rank, style, isCenter = false }) {
    if (!user) return <div className={`h-full w-full rounded-2xl border-2 border-dashed border-slate-800 bg-slate-900/20 opacity-50 ${isCenter ? 'h-[100%]' : 'h-[85%]'}`} />;

    return (
        <motion.div
            layoutId={user.id}
            className={`
                relative flex flex-col items-center justify-end p-6 rounded-t-3xl border-x border-t border-b-0 backdrop-blur-md transition-all duration-500
                ${style.bg} ${style.shadow}
                ${isCenter ? 'h-[100%] z-20 scale-105' : 'h-[85%] z-10 opacity-80'}
            `}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
        >
            {/* Rank Badge Floating */}
            <div className={`
                absolute -top-5 px-4 py-1 rounded-full font-black text-slate-900 shadow-lg border-2 border-white/20
                ${rank === 1 ? 'bg-yellow-400 text-lg' : rank === 2 ? 'bg-slate-300' : 'bg-amber-600'}
            `}>
                #{rank}
            </div>

            <div className="flex flex-col items-center text-center w-full mb-4">
                {style.icon}
                <div className={`
                    rounded-full flex items-center justify-center font-black text-slate-900 bg-current mb-3 shadow-lg
                    ${style.color.replace('text-', 'bg-')}
                    ${isCenter ? 'w-20 h-20 text-3xl' : 'w-14 h-14 text-xl'}
                `}>
                    {user.username.charAt(0).toUpperCase()}
                </div>

                <h2 className={`font-bold text-white mb-1 truncate w-full ${isCenter ? 'text-2xl' : 'text-lg'}`}>
                    {user.username}
                </h2>
                <div className={`font-mono font-bold ${style.color} ${isCenter ? 'text-4xl' : 'text-2xl'}`}>
                    {user.score}
                </div>
            </div>
             {/* Base visual supaya terlihat menapak */}
             <div className={`absolute bottom-0 w-full opacity-30 ${style.color.replace('text-', 'bg-')} h-full z-[-1] rounded-t-3xl`} />
        </motion.div>
    );
}