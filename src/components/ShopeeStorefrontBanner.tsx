import React, { useState } from 'react';
import { ShoppingBag, ExternalLink, Copy, Check, Sparkles, Store, ShieldCheck } from 'lucide-react';

interface ShopeeStorefrontBannerProps {
  storefrontUrl: string;
}

export const ShopeeStorefrontBanner: React.FC<ShopeeStorefrontBannerProps> = ({ storefrontUrl }) => {
  const [copied, setCopied] = useState(false);

  const handleOpenStore = () => {
    let url = storefrontUrl.trim();
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = `https://${url}`;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(storefrontUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-gradient-to-r from-orange-600 via-[#EE4D2D] to-red-600 rounded-3xl p-5 sm:p-6 text-white shadow-xl relative overflow-hidden border border-orange-400/40 my-4">
      {/* Background Decorative Element */}
      <div className="absolute -right-6 -bottom-8 opacity-15 pointer-events-none">
        <ShoppingBag className="w-56 h-56 text-white" />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-5">
        {/* Left Side Content */}
        <div className="space-y-2 text-center md:text-left max-w-2xl">
          <div className="inline-flex items-center gap-1.5 bg-yellow-400 text-orange-950 px-3 py-1 rounded-full text-xs font-black tracking-wide shadow-sm">
            <Sparkles className="w-3.5 h-3.5 fill-current animate-bounce" />
            <span>LOJA OFICIAL PARCEIRA SHOPEE</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center justify-center md:justify-start gap-2">
            <Store className="w-6 h-6 text-yellow-300" />
            <span>Coleção Exclusiva Shopee Parceria</span>
          </h2>

          <p className="text-xs sm:text-sm text-orange-100 leading-relaxed">
            Acesse a nossa loja oficial na Shopee e confira o catálogo completo com <strong>ofertas verificadas</strong>, cupons de desconto acumulativos e frete grátis direto na plataforma!
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-[11px] text-orange-200 pt-1 font-semibold">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-yellow-300" /> Loja Verificada na Shopee
            </span>
            <span className="flex items-center gap-1">
              🛍️ Coleção Atualizada
            </span>
          </div>
        </div>

        {/* Right Side Action Buttons */}
        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-center gap-2.5 w-full md:w-auto shrink-0">
          <button
            type="button"
            onClick={handleOpenStore}
            className="w-full sm:w-auto bg-white hover:bg-orange-50 text-[#EE4D2D] font-extrabold text-xs sm:text-sm py-3.5 px-6 rounded-2xl shadow-lg hover:shadow-orange-900/30 transition flex items-center justify-center gap-2 cursor-pointer active:scale-95 border border-white"
          >
            <ShoppingBag className="w-4 h-4 text-[#EE4D2D]" />
            <span>Acessar Loja na Shopee 🛍️</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-60" />
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className={`w-full sm:w-auto py-3.5 px-5 rounded-2xl text-xs font-extrabold transition flex items-center justify-center gap-2 cursor-pointer border backdrop-blur-sm ${
              copied
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                : 'bg-black/20 hover:bg-black/30 text-white border-white/30'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" /> Link Copiado!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-orange-200" /> Copiar Link da Loja
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
