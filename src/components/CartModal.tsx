import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Ticket, 
  Check, 
  Zap, 
  ArrowRight,
  Truck,
  ShieldCheck
} from 'lucide-react';
import { CartItem, Coupon } from '../types';
import { INITIAL_COUPONS } from '../data/initialProducts';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, newQty: number) => void;
  onRemoveItem: (productId: string) => void;
  onToggleSelectItem: (productId: string) => void;
  onProceedToCheckout: (appliedCoupon: Coupon | null) => void;
}

export const CartModal: React.FC<CartModalProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onToggleSelectItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(INITIAL_COUPONS[0]); // Default FRETEGRATIS
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  const selectedItems = cart.filter((item) => item.selecionado);
  const subtotal = selectedItems.reduce(
    (acc, item) => acc + item.product.preco * item.quantidade,
    0
  );

  let frete = selectedItems.length > 0 ? 15.0 : 0.0;
  if (appliedCoupon?.freteGratis && subtotal >= (appliedCoupon.minimoCompra || 0)) {
    frete = 0.0;
  }

  let desconto = 0.0;
  if (appliedCoupon?.descontoPorcentagem && subtotal >= (appliedCoupon.minimoCompra || 0)) {
    desconto = (subtotal * appliedCoupon.descontoPorcentagem) / 100;
  } else if (appliedCoupon?.descontoValor && subtotal >= (appliedCoupon.minimoCompra || 0)) {
    desconto = appliedCoupon.descontoValor;
  }

  const totalFinal = Math.max(0, subtotal + frete - desconto);

  const handleApplyCoupon = () => {
    setCouponError('');
    setCouponSuccess('');
    const found = INITIAL_COUPONS.find(
      (c) => c.codigo.toUpperCase() === couponInput.trim().toUpperCase()
    );

    if (!found) {
      setCouponError('Cupom inválido. Tente FRETEGRATIS ou SHOPEE10.');
      return;
    }

    if (subtotal < found.minimoCompra) {
      setCouponError(`Valor mínimo para o cupom ${found.codigo} é R$ ${found.minimoCompra},00`);
      return;
    }

    setAppliedCoupon(found);
    setCouponSuccess(`Cupom ${found.codigo} aplicado com sucesso!`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-fadeIn">
      <div className="bg-white w-full max-w-lg h-full shadow-2xl flex flex-col justify-between overflow-hidden">
        {/* Cart Header */}
        <div className="p-4 bg-[#EE4D2D] text-white flex items-center justify-between shadow">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-6 h-6" />
            <div>
              <h3 className="font-bold text-base leading-tight">Seu Carrinho de Compras</h3>
              <p className="text-xs text-orange-100">{cart.length} produto(s) adicionado(s)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-orange-600 rounded-full transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-20 h-20 bg-orange-50 text-[#EE4D2D] rounded-full flex items-center justify-center mx-auto shadow-inner">
                <ShoppingBag className="w-10 h-10" />
              </div>
              <h4 className="font-bold text-gray-800 text-lg">Seu carrinho está vazio</h4>
              <p className="text-xs text-gray-500 max-w-xs mx-auto">
                Explore os produtos da Marketplace BR e aproveite cupons de frete grátis e descontos incríveis.
              </p>
              <button
                onClick={onClose}
                className="bg-[#EE4D2D] hover:bg-orange-600 text-white font-bold text-xs py-2.5 px-6 rounded-xl transition shadow cursor-pointer"
              >
                Voltar às Compras
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.product.id}
                className={`p-3.5 rounded-2xl border transition-all flex items-center gap-3 ${
                  item.selecionado
                    ? 'border-[#EE4D2D] bg-orange-50/30 shadow-sm'
                    : 'border-gray-200 bg-white opacity-60'
                }`}
              >
                {/* Selection Checkbox */}
                <input
                  type="checkbox"
                  checked={item.selecionado}
                  onChange={() => onToggleSelectItem(item.product.id)}
                  className="w-4 h-4 accent-[#EE4D2D] rounded cursor-pointer"
                />

                {/* Thumbnail */}
                <img
                  src={item.product.img}
                  alt={item.product.nome}
                  className="w-16 h-16 object-cover rounded-xl border border-gray-200"
                />

                {/* Item Details */}
                <div className="flex-1 min-w-0">
                  <h5 className="text-xs font-bold text-gray-900 truncate">
                    {item.product.nome}
                  </h5>
                  <p className="text-[11px] text-gray-500">
                    Vendido por: <b>{item.product.vendedorNome}</b>
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-black text-xs text-[#EE4D2D]">
                      R$ {(item.product.preco * item.quantidade).toFixed(2).replace('.', ',')}
                    </span>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantidade - 1)}
                        className="p-1 bg-white text-gray-700 hover:bg-gray-200 rounded shadow-xs"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold px-1">{item.quantidade}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantidade + 1)}
                        className="p-1 bg-white text-gray-700 hover:bg-gray-200 rounded shadow-xs"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => onRemoveItem(item.product.id)}
                  className="text-gray-400 hover:text-red-500 p-1 transition cursor-pointer"
                  title="Remover Item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Voucher & Total Summary Section */}
        {cart.length > 0 && (
          <div className="p-4 bg-gray-50 border-t border-gray-200 space-y-3">
            {/* Coupon Code Input */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1">
                <Ticket className="w-4 h-4 text-[#EE4D2D]" /> Cupom de Desconto / Frete Grátis:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Ex: FRETEGRATIS ou SHOPEE10"
                  className="flex-1 bg-white text-xs border border-gray-300 p-2 rounded-xl uppercase outline-none focus:border-[#EE4D2D]"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="bg-gray-800 hover:bg-black text-white px-3 text-xs font-bold rounded-xl transition cursor-pointer"
                >
                  Aplicar
                </button>
              </div>
              {couponError && <p className="text-[11px] text-red-600 font-medium">{couponError}</p>}
              {couponSuccess && <p className="text-[11px] text-green-600 font-medium">{couponSuccess}</p>}
            </div>

            {/* Price Calculations */}
            <div className="bg-white p-3 rounded-2xl border border-gray-200 space-y-1.5 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal ({selectedItems.length} itens):</span>
                <span className="font-semibold">R$ {subtotal.toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-1">
                  <Truck className="w-3 h-3 text-emerald-600" /> Frete estimado:
                </span>
                <span className={frete === 0 ? 'text-emerald-600 font-bold' : ''}>
                  {frete === 0 ? 'GRÁTIS' : `R$ ${frete.toFixed(2).replace('.', ',')}`}
                </span>
              </div>
              {desconto > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Desconto ({appliedCoupon?.codigo}):</span>
                  <span>- R$ {desconto.toFixed(2).replace('.', ',')}</span>
                </div>
              )}
              <div className="border-t border-gray-200 pt-2 flex justify-between text-sm font-black text-gray-900">
                <span>Valor Total:</span>
                <span className="text-[#EE4D2D] text-lg">
                  R$ {totalFinal.toFixed(2).replace('.', ',')}
                </span>
              </div>
            </div>

            {/* Checkout Action Button */}
            <button
              disabled={selectedItems.length === 0}
              onClick={() => {
                onProceedToCheckout(appliedCoupon);
                onClose();
              }}
              className="w-full bg-[#EE4D2D] hover:bg-orange-600 disabled:bg-gray-300 text-white py-3 rounded-2xl font-bold text-sm shadow-lg shadow-orange-500/20 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Zap className="w-5 h-5 fill-current text-yellow-300" />
              Finalizar Pedido com PIX (R$ {totalFinal.toFixed(2).replace('.', ',')})
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
