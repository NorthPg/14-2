import React, { useState, useRef, useEffect } from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import simpleLove from '../assets/Simple Love.mp3';

export const MusicPlayer: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = 0.4; // Default volume 40%
        }

        // Auto-play attempt with fallback
        const attemptPlay = async () => {
            try {
                if (audioRef.current) {
                    await audioRef.current.play();
                    setIsPlaying(true);
                }
            } catch (err) {
                console.log("Autoplay blocked. Waiting for user interaction...");
                // Fallback: Play on first click
                const playOnInteraction = async () => {
                    if (audioRef.current) {
                        await audioRef.current.play();
                        setIsPlaying(true);
                        window.removeEventListener('click', playOnInteraction);
                    }
                };
                window.addEventListener('click', playOnInteraction);
            }
        };

        attemptPlay();
    }, []);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    return (
        <div className="fixed top-4 left-4 z-50 flex items-center gap-2">
            <audio
                ref={audioRef}
                src={simpleLove}
                loop
            />

            <div className={`flex items-center gap-2 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-lg border-2 border-pink-200 transition-all duration-300 ${isPlaying ? 'pr-4' : 'pr-2'}`}>
                <button
                    onClick={togglePlay}
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md transition-all ${isPlaying ? 'bg-pink-400 rotate-0' : 'bg-gray-400 rotate-0'}`}
                >
                    {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-1" />}
                </button>

                {isPlaying && (
                    <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-pink-500 uppercase tracking-widest animate-pulse">Now Playing</span>
                        <span className="text-xs text-gray-600 font-medium truncate max-w-[150px]">Simple Love - Obito</span>
                    </div>
                )}

                {isPlaying && (
                    <button
                        onClick={toggleMute}
                        className="ml-2 p-1.5 hover:bg-pink-50 rounded-full text-pink-400 transition-colors"
                    >
                        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    </button>
                )}
            </div>
        </div>
    );
};
