
import React from 'react';
import { AlbumPhoto } from '../types';
// Imports
import { ChevronLeft, ChevronRight, Sparkles, Loader2, Heart } from 'lucide-react';

interface ScrapbookProps {
  currentPhoto: AlbumPhoto;
  onNext: () => void;
  onPrev: () => void;
  onAIComment: () => void;
  isFading: boolean;
  isLoadingAI: boolean;
  aiComment: string | null;
  currentIndex: number;
  totalCount: number;
}

export const Scrapbook: React.FC<ScrapbookProps> = ({
  currentPhoto,
  onNext,
  onPrev,
  onAIComment,
  isFading,
  isLoadingAI,
  aiComment,
  currentIndex,
  totalCount
}) => {
  return (
    <div className="relative w-full max-w-4xl mx-auto px-4 py-8">
      {/* Decorative Desk Objects */}
      <div className="hidden lg:block absolute -left-20 top-20 opacity-40 rotate-12">
        <div className="w-24 h-24 bg-[#d4a373] rounded-full flex items-center justify-center border-8 border-[#bc8a5f] shadow-lg">
          <div className="text-white text-xs font-bold">COFFEE</div>
        </div>
      </div>

      <div className="relative bg-[#faf3e0] rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.2)] p-2 sm:p-4 border-l-[15px] border-[#8b5e34] flex flex-col md:flex-row gap-4 md:gap-0">

        {/* Left Page: The Polaroid */}
        <div className="w-full md:w-1/2 paper-texture p-6 md:border-r border-dashed border-[#d1bfa7] min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden">
          <div className={`transition-all duration-700 transform ${isFading ? 'translate-x-10 opacity-0 -rotate-6' : 'translate-x-0 opacity-100 rotate-2'} bg-white p-4 pb-12 shadow-xl border border-gray-100 relative max-w-[280px]`}>
            {/* Washi Tape */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-8 bg-pink-200/50 backdrop-blur-sm -rotate-2 border-x border-white/30"></div>

            <img
              src={currentPhoto.img}
              alt="Memory"
              className="w-full aspect-square object-cover mb-4"
            />
            <div className="note-font text-center text-gray-600 text-lg">
              Page {currentIndex} of {totalCount}
            </div>

            {/* Heart Sticker */}
            <div className="absolute -bottom-2 -right-2 bg-red-400 text-white p-2 rounded-full shadow-lg transform rotate-12">
              <Heart size={16} fill="white" />
            </div>
          </div>

          {/* Navigation Overlay */}
          <div className="absolute inset-0 flex justify-between items-center px-2 pointer-events-none">
            <button onClick={onPrev} className="p-2 bg-white/20 hover:bg-white/80 rounded-full pointer-events-auto transition-all">
              <ChevronLeft size={30} className="text-[#8b5e34]" />
            </button>
            <button onClick={onNext} className="p-2 bg-white/20 hover:bg-white/80 rounded-full pointer-events-auto transition-all">
              <ChevronRight size={30} className="text-[#8b5e34]" />
            </button>
          </div>
        </div>

        {/* Right Page: Captions & Notes */}
        <div className="w-full md:w-1/2 paper-texture p-8 flex flex-col relative min-h-[400px]">
          <div className="flex-1 flex flex-col justify-center items-center text-center">
            <h3 className="handwritten text-4xl text-[#6b4226] mb-8 leading-relaxed">
              {currentPhoto.caption}
            </h3>

            {/* AI Generated Note Area */}
            <div className="w-full mt-4 min-h-[120px] relative">
              {aiComment ? (
                <div className="bg-yellow-50/80 p-4 rounded-lg border-2 border-yellow-200/50 transform -rotate-1 animate-in fade-in slide-in-from-top-4 duration-500 shadow-md">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles size={16} className="text-yellow-600" />
                    <span className="text-[10px] font-bold text-yellow-800 uppercase tracking-widest">Ghi chú từ AI</span>
                  </div>
                  <p className="note-font text-xl text-gray-700">"{aiComment}"</p>
                </div>
              ) : (
                <button
                  onClick={onAIComment}
                  disabled={isLoadingAI}
                  className="group flex flex-col items-center gap-3 transition-all hover:scale-105 active:scale-95"
                >
                  <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center text-pink-500 group-hover:bg-pink-200 transition-colors shadow-inner">
                    {isLoadingAI ? <Loader2 size={32} className="animate-spin" /> : <Sparkles size={32} />}
                  </div>
                  <span className="text-sm font-bold text-pink-400 uppercase tracking-widest">Dán thêm Sticker AI</span>
                </button>
              )}
            </div>
          </div>

          {/* Bottom Decorations */}
          <div className="mt-auto flex justify-between items-end">
            <div className="flex -space-x-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-[#fcefb4] border-2 border-white flex items-center justify-center shadow-sm">
                  ⭐
                </div>
              ))}
            </div>
            <div className="note-font text-[#8b5e34] opacity-40 text-xl italic">
              14.02.2025
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
