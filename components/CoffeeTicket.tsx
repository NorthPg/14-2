
import React from 'react';
import { X, Coffee, Ticket, Calendar, Heart } from 'lucide-react';

interface CoffeeTicketProps {
  onClose: () => void;
}

export const CoffeeTicket: React.FC<CoffeeTicketProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-md bg-[#fdfaf3] rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in duration-300">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 hover:bg-black/5 rounded-full transition-colors z-20"
        >
          <X className="text-[#8b5e34]" />
        </button>

        {/* Ticket Top Part */}
        <div className="bg-[#8b5e34] p-6 text-center relative">
          <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-[#f4e7d3] rounded-full"></div>
          <div className="absolute -bottom-3 -right-3 w-6 h-6 bg-[#f4e7d3] rounded-full"></div>

          <div className="flex justify-center mb-2">
            <div className="bg-yellow-400 p-2 rounded-full shadow-lg">
              <Ticket className="text-[#8b5e34]" fill="white" />
            </div>
          </div>
          <h3 className="handwritten text-3xl text-white font-bold tracking-wide">
            Valentine Date Invitation
          </h3>
        </div>

        {/* Ticket Body */}
        <div className="p-8 paper-texture">
          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-pink-100 rounded-lg text-pink-500">
                <Coffee size={24} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Sản phẩm</p>
                <p className="note-font text-2xl text-[#6b4226]">Một buổi gặp mặt cùng Anh</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 bg-blue-100 rounded-lg text-blue-500">
                <Calendar size={24} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Thời gian</p>
                <p className="note-font text-2xl text-[#6b4226]">Bất cứ khi nào Em rảnh</p>
              </div>
            </div>

            <div className="border-t-2 border-dashed border-gray-200 pt-6 mt-2 flex items-center justify-between">
              <div className="flex flex-col">
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Mã Voucher</p>
                <p className="font-mono font-bold text-[#8b5e34]">#LOVE-2WEEKS-1402</p>
              </div>

              {/* Fake QR Code */}
              <div className="w-16 h-16 bg-white border-2 border-gray-100 p-1 flex flex-wrap gap-0.5">
                {[...Array(25)].map((_, i) => (
                  <div key={i} className={`w-[20%] h-[20%] ${Math.random() > 0.5 ? 'bg-black' : 'bg-transparent'}`}></div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="handwritten text-xl text-[#d62828] mb-4">
              "Em đồng ý nhé?"
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => { alert("Yesss! Biết ngay mà. Nhắn tin chốt lịch nhé! ❤️"); onClose(); }}
                className="px-6 py-2 bg-[#d62828] text-white rounded-full font-bold shadow-md hover:bg-red-700 transition-colors"
              >
                Đồng ý ❤️
              </button>
              <button
                onMouseEnter={(e) => {
                  const btn = e.currentTarget;
                  btn.style.transform = `translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px)`;
                }}
                onTouchStart={(e) => {
                  const btn = e.currentTarget;
                  btn.style.transform = `translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px)`;
                }}
                className="px-6 py-2 bg-gray-200 text-gray-500 rounded-full font-bold transition-transform duration-200"
              >
                Từ chối
              </button>
            </div>
          </div>
        </div>

        {/* Ticket Bottom Footer */}
        <div className="bg-[#f0e4cf] p-3 text-center border-t border-gray-100">
          <p className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.2em]">
            Hợp lệ tại mọi quán cafe trong thành phố
          </p>
        </div>
      </div>
    </div>
  );
};
