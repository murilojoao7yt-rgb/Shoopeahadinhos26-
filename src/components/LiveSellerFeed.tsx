import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { createRandomOtherSellerProduct } from '../data/otherSellersProducts';
import { Radio, Sparkles, Store, MapPin, ExternalLink, RefreshCw, Zap, Eye, CheckCircle2 } from 'lucide-react';

interface LiveSellerFeedProps {
  products: Product[];
  onAddNewLiveProduct: (newProd: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const LiveSellerFeed: React.FC<LiveSellerFeedProps> = ({
  products,
  onAddNewLiveProduct,
  onSelectProduct,
}) => {
  const [lastPublished, setLastPublished] = useState<Product | null>(null);
  const [showToast, setShowToast] = useState<boolean>(false);

  // Filter products published by other sellers
  const otherSellerProducts = products
    .filter((p) => p.vendedorId !== 'user-demo-br-1')
    .sort((a, b) => b.criadoEm - a.criadoEm);

  // Auto-live update new seller product in background
  useEffect(() => {
    const timer = setInterval(() => {
      const newProd = createRandomOtherSellerProduct();
      onAddNewLiveProduct(newProd);
      setLastPublished(newProd);
      setShowToast(true);

      setTimeout(() => {
        setShowToast(false);
      }, 5000);
    }, 22000);

    return () => clearInterval(timer);
  }, [onAddNewLiveProduct]);

  const formatTimeAgo = (timestamp: number) => {
    const secondsAgo = Math.max(1, Math.floor((Date.now() - timestamp) / 1000));
    if (secondsAgo < 60) return `há ${secondsAgo} seg`;
    const minutesAgo = Math.floor(secondsAgo / 60);
    if (minutesAgo < 60) return `há ${minutesAgo} min`;
    const hoursAgo = Math.floor(minutesAgo / 60);
    return `há ${hoursAgo} h`;
  };

  return (
    <div className="bg-gradient-to-r from-slate-900 via-gray-900 to-orange-950 text-white rounded-3xl p-5 sm:p-6 shadow-2xl border border-gray-800 space-y-4 relative overflow-hidden">
      {/* Background Subtle Pulsing Glow */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-orange-600/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-800 pb-4 relative z-10">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <span className="text-xs uppercase tracking-wider font-extrabold text-red-400 flex items-center gap-1">
              <Radio className="w-3.5 h-3.5 animate-pulse" /> Transmissão do Mercado Ao Vivo
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-black text-white flex items-center gap-2">
            Publicações de Outros Vendedores
            <span className="bg-yellow-400/20 text-yellow-300 border border-yellow-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
              Comunidade BR 🇧🇷
            </span>
          </h3>
          <p className="text-xs text-gray-400">
            Acompanhe em tempo real os novos produtos que outros vendedores estão cadastrando e ativando no marketplace.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-3 py-2 rounded-2xl text-xs font-bold">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-400" />
            <span>Transmissão em Tempo Real</span>
          </span>
        </div>
      </div>

      {/* Floating Live Notification Banner for New Arrivals */}
      {showToast && lastPublished && (
        <div className="bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 text-white p-3.5 rounded-2xl shadow-xl border border-orange-400/50 flex items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-center gap-3 overflow-hidden">
            <img
              src={lastPublished.img}
              alt={lastPublished.nome}
              className="w-10 h-10 object-cover rounded-xl border border-white/30 shrink-0"
            />
            <div className="truncate text-xs">
              <div className="flex items-center gap-1.5 font-black text-yellow-200">
                <Sparkles className="w-3.5 h-3.5 animate-bounce" />
                <span>NOVO PRODUTO PUBLICADO AO VIVO!</span>
              </div>
              <p className="font-bold text-white truncate">
                {lastPublished.vendedorNome} ({lastPublished.vendedorEstado}) acabou de publicar: <span className="underline">{lastPublished.nome}</span> por R$ {lastPublished.preco.toFixed(2).replace('.', ',')}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectProduct(lastPublished)}
            className="bg-white text-[#EE4D2D] hover:bg-yellow-300 hover:text-orange-950 font-black text-[11px] px-3 py-1.5 rounded-xl shadow transition shrink-0 flex items-center gap-1 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Ver Produto</span>
          </button>
        </div>
      )}

      {/* Horizontal Scrollable Live Feed Cards */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-gray-400 font-semibold px-1">
          <span>Últimos Itens Publicados por Lojas Parceiras ({otherSellerProducts.length}):</span>
          <span className="text-[11px] text-emerald-400 font-mono">● Atualização Instantânea</span>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 pt-1 scrollbar-thin scrollbar-thumb-gray-700">
          {otherSellerProducts.slice(0, 8).map((prod) => (
            <div
              key={prod.id}
              onClick={() => onSelectProduct(prod)}
              className="min-w-[240px] max-w-[240px] bg-gray-800/80 hover:bg-gray-800 border border-gray-700/80 hover:border-orange-500/50 rounded-2xl p-3 shadow-md transition cursor-pointer flex flex-col justify-between space-y-2 group"
            >
              <div className="space-y-2">
                {/* Header Badge */}
                <div className="flex items-center justify-between text-[10px]">
                  <span className="inline-flex items-center gap-1 text-emerald-400 font-extrabold bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Ao Vivo
                  </span>
                  <span className="text-gray-400 font-mono">{formatTimeAgo(prod.criadoEm)}</span>
                </div>

                {/* Product Thumbnail & Details */}
                <div className="flex items-start gap-2.5">
                  <img
                    src={prod.img}
                    alt={prod.nome}
                    className="w-14 h-14 object-cover rounded-xl border border-gray-600 shrink-0 group-hover:scale-105 transition"
                  />
                  <div className="space-y-0.5 overflow-hidden">
                    <h4 className="font-bold text-xs text-white truncate group-hover:text-orange-400 transition">
                      {prod.nome}
                    </h4>
                    <p className="text-[10px] text-gray-400 flex items-center gap-1">
                      <Store className="w-3 h-3 text-orange-400 shrink-0" />
                      <span className="truncate">{prod.vendedorNome}</span>
                      <span className="bg-gray-700 text-gray-300 font-extrabold text-[9px] px-1 rounded">
                        {prod.vendedorEstado}
                      </span>
                    </p>
                    <p className="text-xs font-black text-[#EE4D2D]">
                      R$ {prod.preco.toFixed(2).replace('.', ',')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-2 border-t border-gray-700/60 flex items-center justify-between text-[10px]">
                <span className="text-emerald-400 font-bold">
                  Comissão: {prod.comissaoPercent}%
                </span>
                <span className="text-gray-300 font-extrabold group-hover:text-yellow-300 transition flex items-center gap-0.5">
                  Detalhes <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
