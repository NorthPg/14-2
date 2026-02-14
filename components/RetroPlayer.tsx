
import React from 'react';
import { AlbumPhoto } from '../types';
import { Play, FastForward, Rewind, Sparkles, Loader2 } from 'lucide-react';

interface RetroPlayerProps {
  currentPhoto: AlbumPhoto;
  onNext: () => void;
  onPrev: () => void;
  onVibeCheck: () => void;
  isFading: boolean;
  isLoadingVibe: boolean;
  vibeMessage: string | null;
  currentIndex: number;
  totalCount: number;
}

export const RetroPlayer: React.FC<RetroPlayerProps> = ({ 
  currentPhoto, 
  onNext, 
  onPrev, 
  onVibeCheck,
  isFading,
  isLoadingVibe,
  vibeMessage,
  currentIndex,
  totalCount
}) => {
  return (
    <div className="relative w-full max-w-[340px] sm:max-w-[380px] bg-[#B2D8D8] rounded-[50px] p-6 shadow-2xl border-4 border-white flex flex-col items-center gap-6 transition-all hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)]">
      
      {/* Top Status Bar */}
      <div className="w-full flex justify-between items-center px-4 opacity-40">
        <div className="flex gap-1">
          <div className="w-1 h-1 bg-black rounded-full animate-pulse"></div>
          <div className="w-1 h-1 bg-black rounded-full animate-pulse delay-75"></div>
          <div className="w-1 h-1 bg-black rounded-full animate-pulse delay-150"></div>
        </div>
        <div className="text-[10px] font-bold tracking-widest uppercase retro-font">LOVE-OS v2.14</div>
        <div className="flex items-center gap-1">
           <div className="w-3 h-3 text-red-500">❤️</div>
           <div className="text-[10px] font-bold">100%</div>
        </div>
      </div>

      {/* Main Screen with Equalizer */}
      <div className="w-full aspect-square bg-white rounded-2xl shadow-inner border-4 border-[#9AB8B8] overflow-hidden relative group">
        <div className={`w-full h-full transition-all duration-500 transform ${isFading ? 'scale-95 opacity-0 rotate-3' : 'scale-100 opacity-100 rotate-0'}`}>
          <img 
            src={currentPhoto.img} 
            alt="Memory" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Floating Vibe Message */}
        {vibeMessage && (
          <div className="absolute inset-0 flex items-center justify-center p-4 z-20">
            <div className="bg-white/90 backdrop-blur-md p-3 rounded-xl border-2 border-[#FFD1DC] text-[#FF4D6D] font-bold text-sm text-center shadow-xl animate-in zoom-in duration-300">
              {vibeMessage}
            </div>
          </div>
        )}
        
        {/* Visual Equalizer Bars */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-end gap-[2px] h-8 opacity-60">
          {[...Array(12)].map((_, i) => (
            <div 
              key={i} 
              className="w-1 bg-white rounded-t-full animate-eq"
              style={{ 
                height: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.1}s`
              }}
            ></div>
          ))}
        </div>

        <div className="absolute top-2 right-2 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-full text-[10px] text-white font-bold">
          TRACK {currentIndex}/{totalCount}
        </div>
      </div>

      {/* Caption & Vibe Button */}
      <div className="w-full flex flex-col items-center text-center px-2 relative">
        <div className={`text-[#4A4A4A] font-bold text-lg leading-tight min-h-[3rem] flex items-center transition-all duration-300 ${isFading ? 'translate-y-2 opacity-0' : 'translate-y-0 opacity-100'}`}>
          {currentPhoto.caption}
        </div>
        
        <button 
          onClick={onVibeCheck}
          disabled={isLoadingVibe}
          className="mt-2 flex items-center gap-1.5 px-3 py-1 bg-white/50 hover:bg-white rounded-full text-[10px] font-bold text-[#6A8A8A] transition-all hover:scale-105 active:scale-95 shadow-sm"
        >
          {isLoadingVibe ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} className="text-yellow-500" />}
          CHECK VIBE
        </button>
      </div>

      {/* Click Wheel Controls */}
      <div className="relative w-40 h-40 rounded-full bg-[#9AB8B8] shadow-[inset_0_2px_10px_rgba(0,0,0,0.1)] flex items-center justify-center">
         {/* Center Play/Pause - Use it for Next too */}
         <button 
           onClick={onNext}
           className="z-10 w-16 h-16 rounded-full bg-white shadow-lg active:shadow-inner active:scale-90 transition-all flex items-center justify-center text-[#B2D8D8] border-2 border-[#f0f0f0]"
         >
           <Play fill="currentColor" size={24} className="ml-1" />
         </button>

         {/* Previous Button */}
         <button 
           onClick={onPrev}
           className="absolute left-3 w-10 h-10 flex items-center justify-center text-white/90 hover:text-white transition-all active:scale-75"
           aria-label="Previous"
         >
           <Rewind size={22} fill="currentColor" />
         </button>

         {/* Next Button */}
         <button 
           onClick={onNext}
           className="absolute right-3 w-10 h-10 flex items-center justify-center text-white/90 hover:text-white transition-all active:scale-75"
           aria-label="Next"
         >
           <FastForward size={22} fill="currentColor" />
         </button>

         <div className="absolute top-3 text-white/50 font-bold text-[10px] tracking-widest">MENU</div>
         <div className="absolute bottom-3 flex gap-1">
           <div className="w-1.5 h-1.5 bg-white/30 rounded-full"></div>
           <div className="w-4 h-1.5 bg-white/50 rounded-full"></div>
           <div className="w-1.5 h-1.5 bg-white/30 rounded-full"></div>
         </div>
      </div>

      <div className="retro-font text-xl text-[#6A8A8A] opacity-30 select-none tracking-widest">
        MADE FOR EM
      </div>

      <style>{`
        @keyframes eq {
          0%, 100% { height: 10%; }
          50% { height: 80%; }
        }
        .animate-eq {
          animation: eq 0.6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
