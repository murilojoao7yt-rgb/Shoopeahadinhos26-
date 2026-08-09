import React, { useState } from 'react';
import { Send, Copy, Check, ExternalLink, X, QrCode, Sparkles, Users, MessageSquare } from 'lucide-react';

interface TelegramModalProps {
  isOpen: boolean;
  onClose: () => void;
  telegramUrl: string;
  onUpdateTelegramUrl?: (newUrl: string) => void;
}

export const TelegramModal: React.FC<TelegramModalProps> = ({
  isOpen,
  onClose,
  telegramUrl,
  onUpdateTelegramUrl,
}) => {
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [inputUrl, setInputUrl] = useState(telegramUrl);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(telegramUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleOpenTelegram = () => {
    let url = telegramUrl.trim();
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = `https://${url}`;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSaveUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateTelegramUrl) {
      let formatted = inputUrl.trim();
      if (formatted && !formatted.startsWith('http') && !formatted.startsWith('t.me')) {
        formatted = `https://t.me/${formatted.replace('@', '')}`;
      } else if (formatted && formatted.startsWith('t.me/')) {
        formatted = `https://${formatted}`;
      }
      onUpdateTelegramUrl(formatted);
    }
    setIsEditing(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-sky-100 animate-scaleUp">
        {/* Header Background */}
        <div className="bg-gradient-to-r from-sky-500 via-sky-600 to-blue-600 p-6 text-white text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white p-1.5 rounded-full transition cursor-pointer"
            title="Fechar"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-16 h-16 bg-white text-sky-500 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg transform -rotate-3 hover:rotate-0 transition">
            <Send className="w-8 h-8 fill-current ml-0.5" />
          </div>

          <span className="bg-sky-400/40 text-sky-100 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border border-sky-300/30">
            Grupo VIP de Clientes
          </span>

          <h3 className="text-2xl font-black mt-2 tracking-tight">
            Grupo no Telegram
          </h3>
          <p className="text-xs text-sky-100 mt-1 max-w-xs mx-auto">
            Acesse achadinhos, cupons de frete grátis e promoções em tempo real!
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5">
          {/* Benefits Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-sky-50/80 p-3 rounded-2xl border border-sky-100 flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-sky-600 shrink-0" />
              <div className="text-left">
                <p className="text-xs font-black text-sky-950">Ofertas Diárias</p>
                <p className="text-[10px] text-sky-700">Até 80% de Desconto</p>
              </div>
            </div>
            <div className="bg-sky-50/80 p-3 rounded-2xl border border-sky-100 flex items-center gap-2.5">
              <Users className="w-5 h-5 text-sky-600 shrink-0" />
              <div className="text-left">
                <p className="text-xs font-black text-sky-950">Comunidade</p>
                <p className="text-[10px] text-sky-700">+10 mil membros</p>
              </div>
            </div>
          </div>

          {/* Link Box */}
          <div className="bg-gray-50 border border-gray-200 p-3.5 rounded-2xl space-y-2">
            <div className="flex items-center justify-between text-xs text-gray-500 font-semibold">
              <span className="flex items-center gap-1">
                <MessageSquare className="w-3.5 h-3.5 text-sky-600" /> Link do Grupo Telegram:
              </span>
              {onUpdateTelegramUrl && (
                <button
                  type="button"
                  onClick={() => setIsEditing(!isEditing)}
                  className="text-sky-600 hover:underline font-bold text-[11px]"
                >
                  {isEditing ? 'Cancelar' : 'Editar Link'}
                </button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleSaveUrl} className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  placeholder="https://t.me/seu_grupo"
                  className="flex-1 bg-white border border-sky-300 px-3 py-1.5 rounded-xl text-xs font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
                />
                <button
                  type="submit"
                  className="bg-sky-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl hover:bg-sky-700 transition"
                >
                  Salvar
                </button>
              </form>
            ) : (
              <div className="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-gray-200 text-xs font-mono font-bold text-gray-800 break-all">
                <span className="truncate">{telegramUrl}</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={handleOpenTelegram}
              className="w-full bg-[#229ED9] hover:bg-sky-600 text-white font-extrabold text-sm py-3.5 px-4 rounded-2xl shadow-lg hover:shadow-sky-500/30 transition flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <Send className="w-4 h-4 fill-current ml-0.5" />
              <span>Entrar no Grupo do Telegram Agora</span>
              <ExternalLink className="w-4 h-4 opacity-80" />
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer border ${
                copied
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'bg-white hover:bg-gray-100 text-gray-700 border-gray-300'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" /> Link do Telegram Copiado!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-sky-600" /> Copiar Link do Grupo
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
