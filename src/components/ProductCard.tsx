import React, { useState } from 'react';
import { 
  Star, 
  Truck, 
  Share2, 
  ShoppingCart, 
  Zap, 
  Check, 
  Award, 
  DollarSign, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBuyNowPix: (product: Product) => void;
  userUid?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onAddToCart,
  onBuyNowPix,
  userUid = 'user-demo-br-1'
}) => {
  const [copiedLink, setCopiedLink] = useState(false);

  const comissaoValor = (product.preco * (product.comissaoPercent / 100)).toFixed(2);
  const percentDesconto = product.precoOriginal
    ? Math.round(((product.precoOriginal - product.preco) / product.precoOriginal) * 100)
    : 0;

  const handleCopyAffiliateLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    const affLink = `${window.location.origin}/?prod=${product.id}&afiliado=${userUid}`;
    navigator.clipboard.writeText(affLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div 
      onClick={() => onSelect(product)}
      className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer relative"
    >
      {/* Top Badges */}
      <div className="relative">
        <div className="aspect-square overflow-hidden bg-gray-50 relative">
          <img
            src={product.img}
            alt={product.nome}
            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
            loading="lazy"
          />

          {/* Shopee Badges Overlay */}
          <div className="absolute top-2 left-2 flex flex-col gap-1 items-start z-10">
            {product.indicado && (
              <span className="bg-[#EE4D2D] text-white text-[10px] font-black px-2 py-0.5 rounded shadow flex items-center gap-1">
                <Award className="w-3 h-3 text-yellow-300 fill-current" /> Indicado
              </span>
            )}
            {product.freteGratis && (
              <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow flex items-center gap-1">
                <Truck className="w-3 h-3" /> Frete Grátis
              </span>
            )}
          </div>

          {/* Discount Percentage Badge */}
          {percentDesconto > 0 && (
            <div className="absolute top-0 right-0 bg-yellow-400 text-orange-950 text-xs font-black px-2 py-1 rounded-bl-xl shadow-md flex flex-col items-center">
              <span>{percentDesconto}%</span>
              <span className="text-[9px] uppercase font-bold leading-none">OFF</span>
            </div>
          )}

          {/* Quick Copy Link Hover Button */}
          <button
            onClick={handleCopyAffiliateLink}
            className={`absolute bottom-2 right-2 p-2 rounded-xl text-xs font-bold shadow-lg transition-all flex items-center gap-1 z-10 cursor-pointer ${
              copiedLink 
                ? 'bg-green-600 text-white scale-105' 
                : 'bg-white/90 backdrop-blur-md text-gray-800 hover:bg-[#EE4D2D] hover:text-white'
            }`}
            title="Copiar Link de Afiliado para Divulgação"
          >
            {copiedLink ? (
              <>
                <Check className="w-3.5 h-3.5" /> Copiado!
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-orange-600 group-hover:text-white" />
                <span className="hidden sm:inline text-[10px]">Link Afiliado</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Information Body */}
      <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2">
        <div>
          {/* Category & Location */}
          <div className="flex items-center justify-between text-[11px] text-gray-500 mb-1">
            <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded text-[10px] font-semibold truncate max-w-[120px]">
              {product.categoria}
            </span>
            <span className="font-semibold text-gray-400">
              {product.vendedorEstado} • BR
            </span>
          </div>

          {/* Product Title */}
          <h4 className="text-xs sm:text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-[#EE4D2D] transition-colors leading-snug">
            {product.nome}
          </h4>
        </div>

        <div>
          {/* Price Section */}
          <div className="mt-1">
            {product.precoOriginal && (
              <span className="text-[11px] text-gray-400 line-through mr-1 font-medium">
                R$ {product.precoOriginal.toFixed(2).replace('.', ',')}
              </span>
            )}
            <div className="flex items-baseline gap-1">
              <span className="text-xs font-bold text-[#EE4D2D]">R$</span>
              <span className="text-lg sm:text-xl font-black text-[#EE4D2D] tracking-tight">
                {product.preco.toFixed(2).replace('.', ',')}
              </span>
            </div>
          </div>

          {/* Affiliate Commission Tag (Key Shopee Feature!) */}
          <div className="mt-1.5 bg-emerald-50 border border-emerald-200 rounded-lg p-1.5 flex items-center justify-between text-[11px] text-emerald-800">
            <span className="font-medium flex items-center gap-1 text-emerald-700">
              <DollarSign className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
              Comissão Afiliado:
            </span>
            <span className="font-black text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
              R$ {comissaoValor.replace('.', ',')} ({product.comissaoPercent}%)
            </span>
          </div>

          {/* Rating and Sales Count */}
          <div className="flex items-center justify-between text-[11px] text-gray-500 mt-2 pt-2 border-t border-gray-100">
            <div className="flex items-center gap-1 text-amber-500 font-bold">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-gray-400 text-[10px]">({product.reviewsCount})</span>
            </div>
            <span className="font-semibold text-gray-600">
              {product.vendasCount >= 1000 
                ? `${(product.vendasCount / 1000).toFixed(1)}k` 
                : product.vendasCount} vendidos
            </span>
          </div>
        </div>

        {/* Card Action Buttons */}
        <div className="pt-2 grid grid-cols-2 gap-1.5" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => onAddToCart(product)}
            className="bg-orange-50 hover:bg-orange-100 text-[#EE4D2D] border border-orange-300 font-bold text-xs py-2 px-2 rounded-xl transition flex items-center justify-center gap-1 cursor-pointer"
            title="Adicionar ao Carrinho"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Carrinho</span>
          </button>

          <button
            onClick={() => onBuyNowPix(product)}
            className="bg-[#EE4D2D] hover:bg-orange-600 text-white font-bold text-xs py-2 px-2 rounded-xl shadow transition flex items-center justify-center gap-1 cursor-pointer"
            title="Comprar com PIX Instantâneo"
          >
            <Zap className="w-3.5 h-3.5 fill-current text-yellow-300" />
            <span>PIX Rápido</span>
          </button>
        </div>
      </div>
    </div>
  );
};
