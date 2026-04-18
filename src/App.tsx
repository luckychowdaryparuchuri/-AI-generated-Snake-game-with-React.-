import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gamepad2, Headphones, Trophy, Play, Pause } from 'lucide-react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import NeonBackground from './components/NeonBackground';
import { cn } from './lib/utils';

export default function App() {
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="min-h-screen text-white font-sans selection:bg-cyan-500/30">
      <NeonBackground />
      
      <main className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:grid lg:grid-cols-[1fr_450px_1fr] gap-12 items-center min-h-screen">
        
        {/* Left Side: Stats & Info */}
        <section className="flex flex-col gap-8 order-2 lg:order-1 items-center lg:items-start text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-0 uppercase items-start"
          >
            <div className="flex items-center gap-3 text-cyan-400 font-mono text-xs tracking-widest uppercase opacity-70 mb-4 justify-center lg:justify-start">
               <span className="w-8 h-[1px] bg-cyan-500/50" />
               Live System Status
            </div>
            <h1 className="text-7xl font-black tracking-tighter leading-none mb-2">
              NEON
            </h1>
            <div className="h-14 w-44 bg-gradient-to-r from-cyan-400 to-fuchsia-500 shadow-[0_0_20px_rgba(34,211,238,0.4)]" />
          </motion.div>

          <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
             <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
                <div className="flex items-center gap-2 text-white/40 text-xs uppercase tracking-widest mb-1 font-semibold">
                   <Trophy className="w-3 h-3" />
                   Score
                </div>
                <motion.div 
                  key={score}
                  initial={{ scale: 1.2, color: '#22d3ee' }}
                  animate={{ scale: 1, color: '#fff' }}
                  className="text-3xl font-black font-mono"
                >
                  {score.toString().padStart(4, '0')}
                </motion.div>
             </div>
             
             <button 
                onClick={() => setIsPaused(!isPaused)}
                className={cn(
                  "border rounded-2xl p-6 backdrop-blur-md transition-all flex flex-col justify-between items-start group",
                  isPaused 
                    ? "bg-fuchsia-500/20 border-fuchsia-500/50 text-fuchsia-400" 
                    : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                )}
             >
                <div className="text-xs uppercase tracking-widest font-semibold opacity-60 mb-1">
                   Engine
                </div>
                <div className="flex items-center gap-3">
                   {isPaused ? <Play className="w-5 h-5 fill-current" /> : <Pause className="w-5 h-5 fill-current" />}
                   <span className="font-black text-2xl uppercase tracking-tighter">{isPaused ? 'RUN' : 'HALT'}</span>
                </div>
             </button>
          </div>

          <div className="text-white/30 text-xs font-mono max-w-xs leading-relaxed">
            SYSTEM_ID: V09-SNK-SYNTH<br />
            LATENCY: 14MS<br />
            MODULE: NEON_GAME_ENGINE_V2_4
          </div>
        </section>

        {/* Center: Game Window */}
        <section className="relative order-1 lg:order-2 flex justify-center w-full">
           <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.5 }}
             className="w-full max-w-[400px]"
           >
             <div className="mb-4 flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                   <span className="text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase">System Active</span>
                </div>
                <Gamepad2 className="w-4 h-4 text-white/20" />
             </div>
             <SnakeGame onScoreChange={setScore} isPaused={isPaused} />
             <div className="mt-6 flex justify-center gap-4 text-[10px] font-bold text-white/20">
                <span className="px-2 py-1 border border-white/10 rounded select-none">ARROWS TO MOVE</span>
                <span className="px-2 py-1 border border-white/10 rounded select-none">SPACE TO HALT</span>
             </div>
           </motion.div>
        </section>

        {/* Right Side: Player */}
        <section className="flex flex-col gap-6 order-3 w-full lg:max-w-sm">
          <div className="flex items-center gap-3 text-fuchsia-400 font-mono text-xs tracking-widest uppercase opacity-70 mb-2 justify-center lg:justify-start">
             Audio Processing
             <span className="w-8 h-[1px] bg-fuchsia-500/50" />
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-black/40 border border-white/10 rounded-3xl p-6 backdrop-blur-xl relative overflow-hidden group shadow-2xl"
          >
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Headphones className="w-12 h-12" />
             </div>
             <MusicPlayer />
          </motion.div>
          
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-[10px] font-mono leading-tight text-white/40 flex flex-col gap-1">
             <div className="flex justify-between">
                <span>BITRATE</span>
                <span className="text-white/60">320 KBPS</span>
             </div>
             <div className="flex justify-between">
                <span>CODEC</span>
                <span className="text-white/60">AI_SYNTH_HIFI</span>
             </div>
             <div className="flex justify-between">
                <span>BUFFER</span>
                <span className="text-cyan-400">STABLE</span>
             </div>
          </div>
        </section>

      </main>

      {/* Footer Branding */}
      <footer className="fixed bottom-6 left-6 hidden lg:block">
         <div className="flex items-center gap-2 group cursor-default">
            <div className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-fuchsia-500 rounded-full" />
            <div className="text-[10px] font-bold tracking-widest text-white/40 uppercase group-hover:text-white/60 transition-colors">
               Designed by AI Studio<br />
               Protocol 2026
            </div>
         </div>
      </footer>
    </div>
  );
}
