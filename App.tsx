
import React, { useState, useCallback } from 'react';
import { Scrapbook } from './components/Scrapbook';
import { Footer } from './components/Footer';
import { CoffeeTicket } from './components/CoffeeTicket';
import { ALBUM_DATA } from './constants';
import { MusicPlayer } from './components/MusicPlayer';
import { GoogleGenAI } from "@google/genai";

const App: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [aiComment, setAiComment] = useState<string | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [showHearts, setShowHearts] = useState(false);
  const [showTicket, setShowTicket] = useState(false);

  const handleNext = useCallback(() => {
    setIsFading(true);
    setAiComment(null);
    setTimeout(() => {
      const nextIndex = (currentIndex + 1) % ALBUM_DATA.length;
      setCurrentIndex(nextIndex);
      setIsFading(false);
      if (nextIndex === ALBUM_DATA.length - 1) {
        setShowHearts(true);
        setTimeout(() => setShowHearts(false), 4000);
      }
    }, 400);
  }, [currentIndex]);

  const handlePrev = useCallback(() => {
    setIsFading(true);
    setAiComment(null);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + ALBUM_DATA.length) % ALBUM_DATA.length);
      setIsFading(false);
    }, 400);
  }, []);

  const handleAIComment = async () => {
    setIsLoadingAI(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Hãy đóng vai một sticker thông minh dán vào sổ tay kỷ niệm. Dựa vào caption này: "${ALBUM_DATA[currentIndex].caption}", hãy viết một lời bình cực kỳ ngắn, dễ thương và hài hước (dưới 12 từ), xưng hô Anh và Em. Phù hợp cho một cặp đôi mới quen 2 tuần.`,
      });
      setAiComment(response.text || "Vibe này là 'đỉnh của chóp' luôn em ơi! ✨");
    } catch (error) {
      setAiComment("Đoạn này anh định viết gì đó hay lắm mà quên mất rồi... Nhưng em xinh là được! ❤️");
    } finally {
      setIsLoadingAI(false);
    }
  };

  const handleInvite = () => {
    setShowTicket(true);
    setShowHearts(true);
    setTimeout(() => setShowHearts(false), 3000);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative overflow-hidden bg-[#f4e7d3]">
      <MusicPlayer />
      {/* Rose Petal Background Animation */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-fall text-xl"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${10 + Math.random() * 10}s`,
              animationDelay: `${Math.random() * 5}s`
            }}
          >
            🌸
          </div>
        ))}
      </div>

      {/* Final Celebration Hearts/Coffee Beans */}
      {showHearts && (
        <div className="absolute inset-0 pointer-events-none z-[60] overflow-hidden">
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-float-heart text-3xl"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                opacity: 0
              }}
            >
              {i % 2 === 0 ? '❤️' : '☕'}
            </div>
          ))}
        </div>
      )}

      <main className="flex-1 flex items-center justify-center w-full z-10">
        <Scrapbook
          currentPhoto={ALBUM_DATA[currentIndex]}
          onNext={handleNext}
          onPrev={handlePrev}
          onAIComment={handleAIComment}
          isFading={isFading}
          isLoadingAI={isLoadingAI}
          aiComment={aiComment}
          totalCount={ALBUM_DATA.length}
          currentIndex={currentIndex + 1}
        />
      </main>

      <Footer onInvite={handleInvite} />

      {/* Overlay Ticket */}
      {showTicket && (
        <CoffeeTicket onClose={() => setShowTicket(false)} />
      )}

      <style>{`
        @keyframes fall {
          0% { transform: translateY(-10vh) rotate(0deg); }
          100% { transform: translateY(110vh) rotate(360deg); }
        }
        .animate-fall {
          animation: fall linear infinite;
        }
        @keyframes float-heart {
          0% { transform: translateY(100vh) scale(0); opacity: 1; }
          100% { transform: translateY(-20vh) scale(1.5); opacity: 0; }
        }
        .animate-float-heart {
          animation: float-heart 3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
