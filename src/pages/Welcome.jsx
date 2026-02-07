import React, { useState } from 'react';
import { useGameSession } from '../hooks/useGameSession';
import { Gamepad2, Loader2, Sparkles } from 'lucide-react';

export default function Welcome() {
  const [name, setName] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const { startGame, isStarting } = useGameSession();

  const handleStart = (e) => {
    e.preventDefault();
    if (name.trim()) startGame(name);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-slate-950 overflow-hidden text-white selection:bg-cyan-500/30">
      
      {/* --- Background Ambient Glow Effects --- */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-cyan-600/20 rounded-full blur-[128px] animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px]" />

      {/* --- Main Card Container (Glassmorphism) --- */}
      <div className="relative z-10 w-full max-w-md p-8 mx-4">
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl" />
        
        <div className="relative z-20 flex flex-col items-center">
          
          {/* Icon Header */}
          <div className="relative mb-6 group">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
            <div className="relative bg-slate-900 p-4 rounded-2xl border border-white/10 shadow-inner">
              <Gamepad2 size={48} className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
            </div>
          </div>

          {/* Typography */}
          <h1 className="text-5xl font-black mb-2 text-center tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-cyan-100 to-slate-400 drop-shadow-sm">
            EXPO CHALLENGE
          </h1>
          
          <div className="flex items-center gap-2 mb-10 text-slate-400 bg-slate-800/50 px-4 py-1.5 rounded-full border border-white/5 text-sm font-medium">
            <Sparkles size={14} className="text-yellow-400" />
            <span>Jawab cepat, menangkan hadiah!</span>
          </div>

          {/* Form */}
          <form onSubmit={handleStart} className="w-full flex flex-col gap-5">
            
            {/* Input Group */}
            <div className="relative group">
              <input 
                type="text" 
                placeholder=" " // Trick for floating label logic if needed, or keep blank
                className={`
                  w-full p-4 rounded-xl bg-slate-950/50 border-2 
                  text-white text-lg font-bold text-center tracking-wide
                  placeholder:text-slate-600 focus:outline-none transition-all duration-300
                  ${isFocused ? 'border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.15)]' : 'border-slate-800 hover:border-slate-700'}
                `}
                value={name}
                onChange={(e) => setName(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                autoFocus
              />
              {/* Placeholder Simulation (Optional aesthetic text if input is empty) */}
              {!name && !isFocused && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-slate-500 font-medium">
                  Ketik Nama Panggilan...
                </div>
              )}
            </div>

            {/* Button */}
            <button 
              disabled={isStarting || !name}
              className="
                group relative w-full overflow-hidden rounded-xl p-[1px]
                disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.98]
              "
            >
              {/* Button Gradient Border/Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 animate-gradient-x" />
              
              {/* Button Inner Content */}
              <div className="
                relative h-full bg-slate-900 group-hover:bg-slate-900/80 
                text-white font-bold py-4 rounded-[11px] text-lg tracking-wide
                flex justify-center items-center gap-3 transition-colors
              ">
                {isStarting ? (
                  <>
                    <Loader2 className="animate-spin text-cyan-400" />
                    <span className="text-slate-300">Menghubungkan...</span>
                  </>
                ) : (
                  <>
                    <span className="group-hover:text-cyan-300 transition-colors">GAS MAIN</span>
                    <Gamepad2 size={20} className="group-hover:translate-x-1 transition-transform duration-300 text-purple-400" />
                  </>
                )}
              </div>
            </button>

          </form>
        </div>
      </div>

      {/* Footer / Branding subtle */}
      <p className="absolute bottom-6 text-slate-600 text-xs font-medium tracking-widest uppercase opacity-50">
        Powered by GameSession Engine
      </p>
    </div>
  );
}