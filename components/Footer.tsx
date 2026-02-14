
import React from 'react';

interface FooterProps {
  onInvite: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onInvite }) => {
  return (
    <footer className="mt-12 mb-6 flex flex-col items-center gap-6 relative z-10">
      <div className="note-font text-[#6b4226] text-lg sm:text-xl opacity-80 max-w-md text-center px-4 leading-relaxed">
        "Tuy mới chỉ đồng hành cùng nhau 14 ngày, nhưng anh thấy trang nào trong cuốn sổ này cũng đều đặc biệt..."
      </div>
      
      <div className="flex flex-col items-center gap-4">
        <h2 className="handwritten text-3xl sm:text-4xl font-bold text-[#d62828] drop-shadow-sm">
          Happy Valentine's Day, Em! ❤️
        </h2>
        <button 
          onClick={onInvite}
          className="group relative px-8 py-3 bg-[#8b5e34] text-white rounded-lg font-bold shadow-[0_5px_0_#5d3f23] hover:shadow-[0_2px_0_#5d3f23] hover:translate-y-[3px] active:translate-y-[5px] active:shadow-none transition-all"
        >
          Mời đi cafe ☕
          <span className="absolute -top-2 -right-2 bg-yellow-400 text-[#8b5e34] text-[10px] px-2 py-0.5 rounded-full font-black border-2 border-white rotate-12 group-hover:rotate-0 transition-transform">
            Bấm nè!
          </span>
        </button>
      </div>
    </footer>
  );
};
