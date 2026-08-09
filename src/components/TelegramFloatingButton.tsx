import React from 'react';
import { Send, Sparkles } from 'lucide-react';

interface TelegramFloatingButtonProps {
  onOpenModal: () => void;
  telegramUrl: string;
}

export const TelegramFloatingButton: React.FC<TelegramFloatingButtonProps> = ({
  onOpenModal,
}) => {
  return (
    <div className="fixed bottom-5 left-4 z-40 animate-fadeIn">
      <button
        type="button"
        onClick={onOpenModal}
        className="group relative flex items-center gap-2.5 bg-[#229ED9] hover:bg-sky-600 text-white p-3 sm:px-4 sm:py-3 rounded-full shadow-2xl hover:shadow-sky-500/50 transition-all duration-300 border-2 border-white cursor-pointer active:scale-95"
        title="Acessar Grupo Telegram"
      >
        {/* Pulse Ring */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-yellow-400 border border-white text-[9px] font-black text-orange-950 items-center justify-center">
            ★
          </span>
        </span>

        <div className="bg-white text-[#229ED9] p-1.5 rounded-full shadow-inner flex items-center justify-center shrink-0">
          <Send className="w-5 h-5 fill-current ml-0.5" />
        </div>

        <div className="hidden sm:flex flex-col text-left pr-1">
          <span className="text-xs font-black leading-tight flex items-center gap-1">
            Grupo Telegram <Sparkles className="w-3 h-3 text-yellow-300" />
          </span>
          <span className="text-[10px] text-sky-100 font-semibold leading-tight">
            Achadinhos & Ofertas
          </span>
        </div>
      </button>
    </div>
  );
};
