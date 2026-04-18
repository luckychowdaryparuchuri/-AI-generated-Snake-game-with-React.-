import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRACKS } from '../constants';
import { cn } from '../lib/utils';

const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error("Audio playback error:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio change playback error:", e));
    }
  }, [currentTrackIndex, isPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Audio Element */}
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={skipForward}
      />

      {/* Track Info & Visualizer Mock */}
      <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10">
        <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 group">
          <img
            src={currentTrack.cover}
            alt={currentTrack.title}
            className={cn(
              "w-full h-full object-cover transition-transform duration-500",
              isPlaying && "scale-110"
            )}
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
             <div className="absolute inset-0 bg-cyan-500/20 flex items-center justify-center">
                <Music className="w-6 h-6 text-white animate-bounce" />
             </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="text-white font-bold truncate tracking-tight">{currentTrack.title}</h3>
              <p className="text-white/40 text-sm truncate">{currentTrack.artist}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-1">
           {[...Array(5)].map((_, i) => (
             <motion.div
               key={i}
               animate={{ 
                 opacity: isPlaying ? [0.2, 1, 0.4, 1, 0.2][(i + Math.floor(Date.now()/500)) % 5] : 1
               }}
               transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
               className="w-1 h-1 bg-cyan-400 rounded-full"
             />
           ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-6">
        {/* Progress Bar */}
        <div className="relative h-1 w-full bg-white/10 rounded-full overflow-hidden cursor-pointer group">
          <div 
            className="absolute top-0 left-0 h-full bg-white/20"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between px-2">
          <button className="text-white/40 hover:text-white transition-colors">
            <Volume2 className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-8">
            <button 
              onClick={skipBack}
              className="text-white hover:text-white transition-colors"
            >
              <SkipBack className="w-6 h-6 fill-current" />
            </button>
            
            <button 
              onClick={togglePlay}
              className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,255,255,0.4)]"
            >
              {isPlaying ? <Pause className="w-7 h-7 fill-current" /> : <Play className="w-7 h-7 fill-current" />}
            </button>
            
            <button 
              onClick={skipForward}
              className="text-white hover:text-white transition-colors"
            >
              <SkipForward className="w-6 h-6 fill-current" />
            </button>
          </div>

          <div className="w-5" /> {/* Spacer */}
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
