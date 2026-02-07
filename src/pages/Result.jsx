import React from 'react'
import { useNavigate } from 'react-router-dom';
import { PartyPopper } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Result() {
  const navigate = useNavigate();
  const username = localStorage.getItem('username');

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-emerald-900 p-6 text-center text-white relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-yellow-400 via-emerald-900 to-emerald-950"></div>

      <motion.div 
        initial={{ scale: 0 }} 
        animate={{ scale: 1 }} 
        className="z-10"
      >
        <PartyPopper size={100} className="text-yellow-400 mx-auto mb-6" />
        <h1 className="text-5xl font-black mb-2">SELESAI!</h1>
        <p className="text-xl text-emerald-200 mb-8">
          Kerja bagus, <span className="font-bold text-white">{username}</span>!
        </p>
        
        <div className="bg-emerald-800/50 p-6 rounded-2xl border border-emerald-700 backdrop-blur-sm mb-10">
          <p className="font-semibold mb-2">Lihat skor kamu di</p>
          <p className="text-3xl font-black text-yellow-400 animate-pulse">LAYAR TV DEPAN!</p>
        </div>

        <button 
          onClick={() => navigate('/')}
          className="px-8 py-4 bg-white text-emerald-900 font-black rounded-full shadow-xl hover:scale-105 transition-transform"
        >
          Main Lagi (Ganti Orang)
        </button>
      </motion.div>
    </div>
  );
}