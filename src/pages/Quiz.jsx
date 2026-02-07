import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useGameSession } from '../hooks/useGameSession';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer, Activity, BrainCircuit, Loader2 } from 'lucide-react';

export default function Quiz() {
  const { questions: rawQuestions, fetchQuestions, isLoadingQuestions, submitQuiz, isSubmitting } = useGameSession();
  const [gameQuestions, setGameQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(10);
  
  // State tambahan untuk efek visual saat memilih
  const [selectedOption, setSelectedOption] = useState(null);

  const timerRef = useRef(null);

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  useEffect(() => {
    if (rawQuestions && rawQuestions.length > 0) {
      const shuffled = [...rawQuestions].sort(() => 0.5 - Math.random());
      setGameQuestions(shuffled.slice(0, 5));
    }
  }, [rawQuestions]);

  // Handle Timer Logic
  useEffect(() => {
    if (gameQuestions.length === 0 || isSubmitting || selectedOption !== null) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleAnswer(-1); // Time out
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [currentIdx, gameQuestions, isSubmitting, selectedOption]);


  const handleAnswer = (idx) => {
    clearInterval(timerRef.current);
    setSelectedOption(idx); // Trigger visual state

    const currentQ = gameQuestions[currentIdx];
    const selectedIdx = idx === -1 ? 999 : idx; // 999 for timeout
    const newAnswers = [...answers, { questionId: currentQ.id, selectedIndex: selectedIdx }];
    setAnswers(newAnswers);

    // Delay sedikit untuk animasi klik sebelum ganti soal
    setTimeout(() => {
      if (currentIdx < gameQuestions.length - 1) {
        setCurrentIdx(prev => prev + 1);
        setTimeLeft(10);
        setSelectedOption(null); // Reset visual
      } else {
        const userId = localStorage.getItem('userId');
        submitQuiz({ userId, answers: newAnswers });
      }
    }, 400); // Sedikit diperlama agar user sadar tombol terpencet
  };

  // --- LOADING STATE ---
  if (isLoadingQuestions || gameQuestions.length === 0) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-950 to-slate-950" />
        <Loader2 className="w-16 h-16 text-cyan-500 animate-spin mb-4 relative z-10" />
        <p className="text-xl font-mono text-cyan-200 animate-pulse relative z-10">MENGUNDUH DATA SOAL...</p>
      </div>
    );
  }
  
  // --- SUBMITTING STATE ---
  if (isSubmitting) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/40 via-slate-950 to-slate-950" />
        <BrainCircuit className="w-20 h-20 text-purple-500 animate-bounce mb-6 relative z-10" />
        <h2 className="text-3xl font-black text-white mb-2 relative z-10">MENGKALKULASI SKOR</h2>
        <p className="text-slate-400 font-mono relative z-10">Mohon tunggu sebentar...</p>
      </div>
    );
  }

  const q = gameQuestions[currentIdx];
  const progressPercent = (timeLeft / 10) * 100;

  // Determine Timer Color
  let timerColor = "from-emerald-500 to-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.5)]";
  if (timeLeft <= 5) timerColor = "from-yellow-500 to-yellow-400 shadow-[0_0_15px_rgba(234,179,8,0.5)]";
  if (timeLeft <= 3) timerColor = "from-red-600 to-red-500 shadow-[0_0_20px_rgba(220,38,38,0.8)] animate-pulse";

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-slate-950 text-white overflow-hidden p-4">
      
      {/* --- Background Effects --- */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-20" />
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-purple-600/10 rounded-full blur-[100px]" />

      {/* --- Main Game Container --- */}
      <div className="relative z-10 w-full max-w-2xl">
        
        {/* Header Info */}
        <div className="flex justify-between items-end mb-6 px-2">
          <div>
            <span className="text-slate-500 text-xs font-bold tracking-widest uppercase block mb-1">Pertanyaan</span>
            <div className="text-3xl font-black text-white flex items-baseline gap-1">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                {currentIdx + 1}
              </span>
              <span className="text-lg text-slate-600">/ {gameQuestions.length}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-slate-900/80 border border-slate-700 px-4 py-2 rounded-full backdrop-blur-md">
            <Timer size={18} className={timeLeft <= 3 ? "text-red-500 animate-spin" : "text-cyan-400"} />
            <span className={`font-mono text-xl font-bold ${timeLeft <= 3 ? "text-red-500" : "text-white"}`}>
              00:{timeLeft.toString().padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Card Component */}
        <div className="relative bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-1 overflow-hidden shadow-2xl">
          
          {/* Progress Bar (Timer) */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-800 z-20">
            <motion.div 
              className={`h-full bg-gradient-to-r ${timerColor}`}
              initial={{ width: "100%" }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ ease: "linear", duration: 1 }}
            />
          </div>

          <div className="p-6 md:p-8">
            <AnimatePresence mode='wait'>
              <motion.div
                key={currentIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Question Text */}
                <div className="mb-8 min-h-[100px] flex items-center">
                  <h2 className="text-2xl md:text-3xl font-bold leading-snug text-white drop-shadow-md">
                    {q.text}
                  </h2>
                </div>

                {/* Options Grid */}
                <div className="grid grid-cols-1 gap-4">
                  {q.options.map((opt, i) => {
                    const isSelected = selectedOption === i;
                    return (
                      <motion.button
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleAnswer(i)}
                        disabled={selectedOption !== null}
                        className={`
                          group relative w-full text-left p-5 rounded-2xl border transition-all duration-300 overflow-hidden
                          ${isSelected 
                            ? "bg-cyan-500/20 border-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.3)]" 
                            : "bg-slate-800/50 border-slate-700 hover:bg-slate-800 hover:border-slate-500"
                          }
                        `}
                      >
                        {/* Hover Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        
                        <div className="relative flex items-center justify-between z-10">
                          <span className={`text-lg font-semibold ${isSelected ? "text-cyan-300" : "text-slate-200 group-hover:text-white"}`}>
                            {opt}
                          </span>
                          {/* Selection Indicator */}
                          <div className={`
                            w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                            ${isSelected ? "border-cyan-400 bg-cyan-400" : "border-slate-600 group-hover:border-slate-400"}
                          `}>
                            {isSelected && <div className="w-2 h-2 bg-slate-900 rounded-full" />}
                          </div>
                        </div>
                      </motion.button>
                    )
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        
        {/* Footer Hint */}
        <div className="mt-6 flex justify-center opacity-50">
          <p className="flex items-center gap-2 text-xs text-slate-500 font-mono tracking-wider">
            <Activity size={14} /> SYSTEM STATUS: ONLINE
          </p>
        </div>

      </div>
    </div>
  );
}