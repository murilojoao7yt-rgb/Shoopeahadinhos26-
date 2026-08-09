import React, { useState } from 'react';
import { Send, ExternalLink, Copy, Check, Sparkles, MessageCircle, ShieldCheck } from 'lucide-react';

interface TelegramBannerProps {
  telegramUrl: string;
  onOpenModal?: () => void;
}

export const TelegramBanner: React.FC<TelegramBannerProps> = ({
  telegramUrl,
  onOpenModal,
}) => {
  const [copied, setCopied] = useState(false);

  const handleOpenTelegram = () => {
    let url = telegramUrl.trim();
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = `https://${url}`;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(telegramUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-gradient-to-r from-sky-600 via-sky-500 to-blue-600 rounded-3xl p-5 sm:p-6 text-white shadow-xl relative overflow-hidden border border-sky-400/40">
      {/* Decorative SVG Pattern */}
      <div className="absolute -right-8 -bottom-8 opacity-15 pointer-events-none">
        <Send className="w-56 h-56 text-white" />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-5">
        {/* Left Info */}
        <div className="space-y-2 text-center md:text-left max-w-2xl">
          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black tracking-wide text-sky-100 border border-white/20">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 fill-current animate-pulse" />
            <span>GRUPO OFICIAL DE ACHADINHOS DA SHOPEE</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center justify-center md:justify-start gap-2">
            <span>Acesse Nosso Grupo do Telegram</span>
            <Send className="w-6 h-6 fill-current text-white hidden sm:inline" />
          </h2>

          <p className="text-xs sm:text-sm text-sky-100 leading-relaxed">
            Receba links de produtos com até <strong>80% de desconto</strong>, cupons de <strong>frete grátis</strong> e achadinhos imperdíveis diretamente no seu celular!
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-[11px] text-sky-200 pt-1 font-semibold">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> Grupo 100% Gratuito
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="w-3.5 h-3.5 text-yellow-300" /> Atualizado Todo Dia
            </span>
          </div>
        </div>

        {/* Right CTA Buttons */}
        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-center gap-2.5 w-full md:w-auto shrink-0">
          <button
            type="button"
            onClick={handleOpenTelegram}
            className="w-full sm:w-auto bg-white hover:bg-sky-50 text-sky-700 font-extrabold text-xs sm:text-sm py-3.5 px-6 rounded-2xl shadow-lg hover:shadow-white/20 transition flex items-center justify-center gap-2 cursor-pointer active:scale-95 border border-white"
          >
            <Send className="w-4 h-4 fill-current text-sky-500" />
            <span>Entrar no Telegram 🚀</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-60" />
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className={`w-full sm:w-auto py-3.5 px-5 rounded-2xl text-xs font-extrabold transition flex items-center justify-center gap-2 cursor-pointer border backdrop-blur-sm ${
              copied
                ? 'bg-emerald-500 text-white border-emerald-400 shadow-md'
                : 'bg-black/20 hover:bg-black/30 text-white border-white/30'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" /> Link Copiado!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-sky-200" /> Copiar Link
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
