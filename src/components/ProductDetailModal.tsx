import React, { useState } from 'react';
import { 
  X, 
  Star, 
  Truck, 
  ShieldCheck, 
  MessageCircle, 
  Share2, 
  ShoppingCart, 
  Zap, 
  Check, 
  Award, 
  Store, 
  Minus, 
  Plus, 
  Clock, 
  ThumbsUp,
  MapPin,
  Trash2
} from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onBuyNowPix: (product: Product, quantity: number) => void;
  userUid?: string;
  onOpenChatWithSeller: (sellerName: string) => void;
  onAddReview?: (productId: string, rating: number, comment: string) => void;
  onDeleteProduct?: (productId: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNowPix,
  userUid = 'user-demo-br-1',
  onOpenChatWithSeller,
  onAddReview,
  onDeleteProduct,
}) => {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeTab, setActiveTab] = useState<'descricao' | 'reviews'>('descricao');

  // Review Form States
  const [newRating, setNewRating] = useState<number>(0);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [newComment, setNewComment] = useState<string>('');
  const [reviewError, setReviewError] = useState<string | null>(null);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (newRating === 0) {
      setReviewError('Por favor, escolha uma avaliação por estrelas.');
      return;
    }
    if (!newComment.trim()) {
      setReviewError('Por favor, escreva um comentário simples.');
      return;
    }
    
    if (onAddReview) {
      onAddReview(product.id, newRating, newComment);
      // Reset Form on successful submit
      setNewRating(0);
      setNewComment('');
      setReviewError(null);
    }
  };

  const comissaoTotal = (product.preco * quantity * (product.comissaoPercent / 100)).toFixed(2);
  const percentDesconto = product.precoOriginal
    ? Math.round(((product.precoOriginal - product.preco) / product.precoOriginal) * 100)
    : 0;

  const handleCopyAffiliate = () => {
    const link = `${window.location.origin}/?prod=${product.id}&afiliado=${userUid}`;
    navigator.clipboard.writeText(link);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleOpenWhatsapp = () => {
    const phone = product.vendedorWhatsapp || '5511999998888';
    const text = encodeURIComponent(`Olá! Vi seu produto "${product.nome}" na Marketplace BR (Shopee Like) e gostaria de mais informações.`);
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-gray-100 my-auto relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-full transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-4 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-50 border border-gray-200 shadow-inner">
              <img
                src={product.img}
                alt={product.nome}
                className="w-full h-full object-cover"
              />

              {product.indicado && (
                <span className="absolute top-3 left-3 bg-[#EE4D2D] text-white text-xs font-black px-3 py-1 rounded-lg shadow flex items-center gap-1">
                  <Award className="w-4 h-4 text-yellow-300 fill-current" /> Vendedor Indicado
                </span>
              )}
            </div>

            {/* Affiliate Link Share Card */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-900">
                <span className="flex items-center gap-1.5">
                  <Share2 className="w-4 h-4 text-emerald-600" /> Programa de Afiliados
                </span>
                <span className="bg-emerald-600 text-white px-2 py-0.5 rounded text-[10px]">
                  {product.comissaoPercent}% Comissão
                </span>
              </div>
              <p className="text-xs text-emerald-800">
                Divulgue seu link exclusivo de afiliado e ganhe <b>R$ {comissaoTotal.replace('.', ',')}</b> por cada venda realizada.
              </p>
              <button
                onClick={handleCopyAffiliate}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                  copiedLink
                    ? 'bg-emerald-700 text-white shadow'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md'
                }`}
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4" /> Link de Afiliado Copiado com Sucesso!
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" /> Copiar Meu Link de Afiliado
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Product Details Section */}
          <div className="flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                <span className="bg-orange-100 text-[#EE4D2D] px-2 py-0.5 rounded font-bold">
                  {product.categoria}
                </span>
                <span className="flex items-center gap-1 text-gray-500">
                  <MapPin className="w-3.5 h-3.5" /> {product.vendedorEstado}, Brasil
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-gray-900 leading-snug">
                {product.nome}
              </h2>

              {/* Rating & Stats */}
              <div className="flex items-center gap-4 text-xs mt-2 text-gray-600 pb-3 border-b border-gray-100">
                <div className="flex items-center gap-1 text-amber-500 font-bold">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{product.rating.toFixed(1)}</span>
                </div>
                <span>•</span>
                <span className="font-semibold">{product.reviewsCount} Avaliações</span>
                <span>•</span>
                <span className="font-semibold text-emerald-600">{product.vendasCount} Vendidos</span>
              </div>

              {/* Price Display */}
              <div className="my-4 bg-orange-50/80 p-4 rounded-2xl border border-orange-100 space-y-1">
                <div className="flex items-center gap-2">
                  {product.precoOriginal && (
                    <span className="text-sm text-gray-400 line-through">
                      R$ {product.precoOriginal.toFixed(2).replace('.', ',')}
                    </span>
                  )}
                  {percentDesconto > 0 && (
                    <span className="bg-red-500 text-white text-xs font-black px-2 py-0.5 rounded">
                      -{percentDesconto}% OFF
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1 text-[#EE4D2D]">
                  <span className="text-sm font-bold">R$</span>
                  <span className="text-3xl font-black tracking-tight">
                    {(product.preco * quantity).toFixed(2).replace('.', ',')}
                  </span>
                  {quantity > 1 && (
                    <span className="text-xs text-gray-500 font-normal ml-2">
                      (R$ {product.preco.toFixed(2).replace('.', ',')} un.)
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-2 text-xs text-gray-600">
                  <Truck className="w-4 h-4 text-emerald-600" />
                  <span>Frete para todo o Brasil • <b>Cupom FRETEGRATIS</b></span>
                </div>
              </div>

              {/* Seller Info Card */}
              <div className="bg-gray-50 rounded-2xl p-3 border border-gray-200 flex items-center justify-between my-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#EE4D2D] text-white rounded-xl">
                    <Store className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">{product.vendedorNome}</p>
                    <p className="text-[11px] text-gray-500 flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-500 fill-current" /> {product.vendedorRating} Avaliação da loja
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handleOpenWhatsapp}
                    className="p-2 bg-green-500 hover:bg-green-600 text-white rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                    title="Conversar no WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span className="hidden sm:inline">WhatsApp</span>
                  </button>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center justify-between py-2 border-y border-gray-100 my-3">
                <span className="text-xs font-bold text-gray-700">Quantidade:</span>
                <div className="flex items-center gap-3 bg-gray-100 p-1 rounded-xl">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-1.5 bg-white text-gray-700 hover:bg-gray-200 rounded-lg shadow-sm transition"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-bold text-sm px-2">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.estoque, q + 1))}
                    className="p-1.5 bg-white text-gray-700 hover:bg-gray-200 rounded-lg shadow-sm transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-xs text-gray-500">{product.estoque} disponíveis</span>
              </div>
            </div>

            {/* Main CTA Buttons */}
            <div className="space-y-2 pt-2">
              <button
                onClick={() => {
                  onBuyNowPix(product, quantity);
                  onClose();
                }}
                className="w-full bg-[#EE4D2D] hover:bg-orange-600 text-white py-3 px-6 rounded-2xl font-bold text-sm shadow-lg shadow-orange-500/20 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-5 h-5 fill-current text-yellow-300" />
                Comprar Agora com PIX Instantâneo
              </button>

              <button
                onClick={() => {
                  onAddToCart(product, quantity);
                  onClose();
                }}
                className="w-full bg-orange-50 hover:bg-orange-100 text-[#EE4D2D] border border-orange-300 py-3 px-6 rounded-2xl font-bold text-sm transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingCart className="w-5 h-5" />
                Adicionar ao Carrinho
              </button>

              {onDeleteProduct && (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Tem certeza de que deseja tirar o produto "${product.nome}" da loja?`)) {
                      onDeleteProduct(product.id);
                      onClose();
                    }
                  }}
                  className="w-full bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 py-2.5 px-4 rounded-2xl font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer mt-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Tirar / Remover Produto da Loja
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Tabs: Description & Reviews */}
        <div className="border-t border-gray-200 p-6 bg-gray-50/50 rounded-b-3xl">
          <div className="flex gap-4 border-b border-gray-200 mb-4">
            <button
              onClick={() => setActiveTab('descricao')}
              className={`pb-2 text-xs sm:text-sm font-bold border-b-2 transition cursor-pointer ${
                activeTab === 'descricao'
                  ? 'border-[#EE4D2D] text-[#EE4D2D]'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              Descrição do Produto
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-2 text-xs sm:text-sm font-bold border-b-2 transition cursor-pointer ${
                activeTab === 'reviews'
                  ? 'border-[#EE4D2D] text-[#EE4D2D]'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              Avaliações de Clientes ({product.reviews?.length || 0})
            </button>
          </div>

          {activeTab === 'descricao' ? (
            <div className="text-xs sm:text-sm text-gray-700 leading-relaxed space-y-3">
              <p>{product.descricao}</p>
              <div className="bg-white p-4 rounded-2xl border border-gray-200 grid grid-cols-2 gap-2 text-xs">
                <div><b>Garantia:</b> 90 dias com Garantia Shopee BR</div>
                <div><b>Origem:</b> Envio Nacional de {product.vendedorEstado}</div>
                <div><b>Estoque Atual:</b> {product.estoque} unidades</div>
                <div><b>Comissão de Afiliado:</b> {product.comissaoPercent}%</div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Review Input Card */}
              <form onSubmit={handleSubmitReview} className="bg-white p-5 rounded-2xl border border-gray-200 space-y-4 shadow-sm">
                <div>
                  <h4 className="text-sm font-black text-gray-900">Deixe sua Avaliação</h4>
                  <p className="text-[11px] text-gray-500">Sua opinião ajuda outros compradores a escolherem melhor!</p>
                </div>
                
                {/* Interactive Star Selector */}
                <div className="space-y-1">
                  <span className="text-xs font-bold text-gray-700 block">Sua Nota:</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((starValue) => {
                      const isHighlighted = starValue <= (hoveredRating || newRating);
                      return (
                        <button
                          type="button"
                          key={starValue}
                          onClick={() => {
                            setNewRating(starValue);
                            setReviewError(null);
                          }}
                          onMouseEnter={() => setHoveredRating(starValue)}
                          onMouseLeave={() => setHoveredRating(0)}
                          className="p-0.5 focus:outline-none cursor-pointer transition hover:scale-115"
                        >
                          <Star
                            className={`w-6 h-6 transition-colors ${
                              isHighlighted
                                ? 'text-amber-500 fill-amber-500'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      );
                    })}
                    {newRating > 0 && (
                      <span className="text-xs font-black text-amber-600 ml-2">
                        {newRating} {newRating === 1 ? 'Estrela' : 'Estrelas'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Comment Textarea */}
                <div className="space-y-1">
                  <label htmlFor="review-comment" className="text-xs font-bold text-gray-700 block">Seu Comentário:</label>
                  <textarea
                    id="review-comment"
                    value={newComment}
                    onChange={(e) => {
                      setNewComment(e.target.value);
                      setReviewError(null);
                    }}
                    placeholder="Conte mais sobre o que gostou ou não no produto..."
                    className="w-full text-xs p-3 border border-gray-200 rounded-xl focus:ring-1 focus:ring-[#EE4D2D] focus:border-[#EE4D2D] outline-none min-h-[80px] bg-gray-50/50"
                  />
                </div>

                {reviewError && (
                  <p className="text-xs font-semibold text-red-500 bg-red-50 p-2.5 rounded-xl border border-red-100">
                    {reviewError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto px-5 py-2.5 bg-[#EE4D2D] hover:bg-orange-600 text-white font-black text-xs rounded-xl shadow-md transition cursor-pointer"
                >
                  Enviar Avaliação
                </button>
              </form>

              {/* Existing Reviews List */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Histórico de Avaliações</h4>
                {product.reviews && product.reviews.length > 0 ? (
                  product.reviews.map((rev) => (
                    <div key={rev.id} className="bg-white p-4 rounded-2xl border border-gray-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-gray-900">{rev.userName}</span>
                        <span className="text-[11px] text-gray-400">{rev.date}</span>
                      </div>
                      <div className="flex text-amber-500">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                      <p className="text-xs text-gray-700">{rev.comment}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-500 italic bg-white p-4 rounded-2xl border border-gray-200 text-center">
                    Ainda não há avaliações cadastradas para este produto.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
