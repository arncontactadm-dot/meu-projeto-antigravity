import { useState, useEffect, useCallback } from 'react';
import { X } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { getWhatsAppContactUrl } from '../utils/whatsapp-contact';

let audioCtx: AudioContext | null = null;

type AudioContextConstructor = typeof AudioContext;
type AudioWindow = Window &
  typeof globalThis & {
    webkitAudioContext?: AudioContextConstructor;
  };

export default function WhatsAppPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Som de notificação via Web Audio API (sem arquivo externo)
  const playNotificationSound = useCallback(() => {
    try {
      if (!audioCtx) {
        const audioWindow = window as AudioWindow;
        const AudioContextClass = audioWindow.AudioContext || audioWindow.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = new AudioContextClass();
      }
      
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      const playTone = (freq: number, start: number, duration: number, volume = 0.3) => {
        if (!audioCtx) return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + start);
        gain.gain.setValueAtTime(0, audioCtx.currentTime + start);
        gain.gain.linearRampToValueAtTime(volume, audioCtx.currentTime + start + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + start + duration);
        osc.start(audioCtx.currentTime + start);
        osc.stop(audioCtx.currentTime + start + duration);
      };
      
      // Dois bipes suaves — estilo notificação de chat
      playTone(880, 0, 0.12);
      playTone(1100, 0.15, 0.18);
    } catch {
      // silencia erros de autoplay
    }
  }, []);

  // Auto-open after 3s on home page
  useEffect(() => {
    if (location.pathname !== '/') return;
    const timer = setTimeout(() => {
      setIsOpen(true);
      playNotificationSound();
    }, 3000);
    return () => clearTimeout(timer);
  }, [location.pathname, playNotificationSound]);

  if (location.pathname !== '/') return null;

  const waLink = getWhatsAppContactUrl();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

      {/* Popup card */}
      {isOpen && (
        <div
          className="relative bg-white rounded-2xl rounded-br-sm shadow-2xl shadow-black/25 w-64 overflow-hidden border border-gray-100"
          style={{ animation: 'slideUpFade 0.4s cubic-bezier(0.34,1.56,0.64,1) both' }}
        >
          {/* Header */}
          <div className="bg-black px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white overflow-hidden flex-shrink-0">
                <img src="/images/logo.png" alt="Bom Sabor" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="text-white font-bold text-xs leading-none">Bom Sabor</p>
                <p className="text-white/70 text-[10px] mt-0.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block animate-pulse"></span>
                  Online agora
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center transition-colors"
              aria-label="Fechar"
            >
              <X className="w-3.5 h-3.5 text-white" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-gray-50">
            {/* Message */}
            <div className="bg-white rounded-2xl rounded-tl-none px-3 py-2.5 shadow-sm border border-gray-100 mb-3">
              <p className="text-gray-800 text-sm leading-relaxed">
                👋 Olá! Estamos <strong>disponíveis</strong> para atendimento agora!<br />
                <span className="text-gray-500 text-xs">Faça seu pedido e receba em casa. 🍕🔥</span>
              </p>
              <p className="text-gray-300 text-[10px] text-right mt-1">agora ✓✓</p>
            </div>

            {/* Typing dots */}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-full bg-white overflow-hidden flex-shrink-0 border border-gray-200">
                <img src="/images/logo.png" alt="" className="w-full h-full object-cover" />
              </div>
              <div className="bg-white rounded-2xl rounded-tl-none px-3 py-2 shadow-sm border border-gray-100 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>

            {/* CTA */}
            {waLink ? (
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full bg-black hover:bg-neutral-800 text-white font-bold py-2.5 rounded-xl transition-all duration-300 hover:scale-[1.02] text-sm shadow-md"
              >
                Iniciar conversa →
              </a>
            ) : null}
          </div>

          {/* Arrow */}
          <div className="absolute -bottom-[7px] right-7 w-3.5 h-3.5 bg-gray-50 border-r border-b border-gray-100 rotate-45"></div>
        </div>
      )}

      {/* Floating toggle button */}
      <button
        onClick={() => {
          const opening = !isOpen;
          setIsOpen(o => !o);
          if (opening) playNotificationSound();
        }}
        className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 group text-white ${
          isOpen ? 'bg-black shadow-xl hover:scale-110 hover:shadow-black/40' : 'bg-transparent hover:scale-110'
        }`}
        aria-label="Abrir chat"
      >
        {/* Pulse ring */}
        {!isOpen ? (
          <span className="absolute inset-0 rounded-full bg-green-500 opacity-25 animate-ping"></span>
        ) : (
          <span className="absolute inset-0 rounded-full bg-white opacity-10 animate-ping"></span>
        )}

        {isOpen ? (
          <X className="w-6 h-6 text-white relative z-10" />
        ) : (
          <img
            src="/images/atendimento.png"
            alt="Atendimento"
            className="w-14 h-14 object-contain relative z-10 transition-transform duration-300 group-hover:scale-110 drop-shadow-md"
          />
        )}

        {/* Green online dot */}
        {!isOpen && (
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-white rounded-full border-2 border-white flex items-center justify-center z-20">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          </span>
        )}
      </button>

      <style>{`
        @keyframes slideUpFade {
          from { opacity: 0; transform: translateY(16px) scale(0.95); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
