import React, { useState, useEffect } from 'react';
import { 
  X, 
  Copy, 
  Check, 
  Clock, 
  QrCode, 
  ShieldCheck, 
  Zap, 
  Sparkles,
  AlertCircle,
  MapPin
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { generatePixCode } from '../utils/pix';
import { CartItem, Coupon, Order, UserProfile } from '../types';

interface PixCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  appliedCoupon: Coupon | null;
  onOrderCompleted: (order: Order) => void;
  user?: UserProfile;
}

export const PixCheckoutModal: React.FC<PixCheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  appliedCoupon,
  onOrderCompleted,
  user,
}) => {
  const [copiedPix, setCopiedPix] = useState(false);
  const [timeLeft, setTimeLeft] = useState(900); // 15 minutes in seconds
  const [paymentApproved, setPaymentApproved] = useState(false);
  const [isEditingAddress, setIsEditingAddress] = useState(false);

  // Address State
  const [endereco, setEndereco] = useState({
    rua: 'Avenida Paulista',
    numero: '1000',
    bairro: 'Bela Vista',
    cidade: 'São Paulo',
    estado: 'SP',
    cep: '01310-100',
    complemento: ''
  });

  // Pre-fill with user address if saved
  useEffect(() => {
    if (isOpen && user?.endereco) {
      setEndereco({
        rua: user.endereco.rua || '',
        numero: user.endereco.numero || '',
        bairro: user.endereco.bairro || '',
        cidade: user.endereco.cidade || '',
        estado: user.endereco.estado || 'SP',
        cep: user.endereco.cep || '',
        complemento: user.endereco.complemento || '',
      });
    }
  }, [isOpen, user]);

  useEffect(() => {
    if (!isOpen || timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft, isOpen]);

  // Reset timer on open
  useEffect(() => {
    if (isOpen) {
      setTimeLeft(900);
      setPaymentApproved(false);
    }
  }, [isOpen]);

  // Calculate totals
  const subtotal = items.reduce((acc, i) => acc + i.product.preco * i.quantidade, 0);
  let frete = 15.0;
  if (appliedCoupon?.freteGratis && subtotal >= (appliedCoupon.minimoCompra || 0)) {
    frete = 0.0;
  }
  let desconto = 0.0;
  if (appliedCoupon?.descontoPorcentagem && subtotal >= (appliedCoupon.minimoCompra || 0)) {
    desconto = (subtotal * appliedCoupon.descontoPorcentagem) / 100;
  } else if (appliedCoupon?.descontoValor && subtotal >= (appliedCoupon.minimoCompra || 0)) {
    desconto = appliedCoupon.descontoValor;
  }
  const valorTotal = Math.max(0, subtotal + frete - desconto);

  // Generate PIX EMV BR Code Payload
  const orderId = `PED-${Date.now().toString().slice(-6)}`;
  const pixPayload = generatePixCode(
    'b53efc0a-192a-40e5-bfee-9cc72ffcacf2',
    'Marketplace BR Shopee',
    'Sao Paulo',
    valorTotal,
    orderId
  );

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(pixPayload)}`;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const handleSimulateInstantPayment = () => {
    setPaymentApproved(true);
    
    // Fire Confetti Celebration
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });

    const newOrder: Order = {
      id: orderId,
      itens: items,
      valorTotal: valorTotal,
      descontoAplicado: desconto,
      freteValor: frete,
      metodoPagamento: 'PIX',
      status: 'Processando',
      codigoPix: pixPayload,
      codigoRastreio: `BR${Math.floor(100000000 + Math.random() * 900000000)}SP`,
      dataCriacao: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      compradorNome: 'Cliente Shopee BR',
      compradorEmail: 'cliente@shopeemarketplace.com.br',
      enderecoEntrega: endereco
    };

    setTimeout(() => {
      onOrderCompleted(newOrder);
    }, 2000);
  };

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixPayload);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 3000);
  };

  if (!isOpen || items.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-gray-100 overflow-hidden my-auto">
        {/* Header */}
        <div className="bg-[#EE4D2D] text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 fill-current text-yellow-300" />
            <div>
              <h3 className="font-bold text-base leading-tight">Pagamento Instantâneo PIX</h3>
              <p className="text-xs text-orange-100">Garantia Mercado BR • Aprovação em segundos</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-orange-600 rounded-full transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {paymentApproved ? (
          /* Payment Success View */
          <div className="p-8 text-center space-y-4">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
              <Check className="w-10 h-10 stroke-[3]" />
            </div>
            <h3 className="text-2xl font-black text-gray-900">Pagamento PIX Confirmado!</h3>
            <p className="text-xs text-gray-600 max-w-md mx-auto">
              Seu pedido <b>#{orderId}</b> no valor de <b>R$ {valorTotal.toFixed(2).replace('.', ',')}</b> foi aprovado e enviado para a Central do Vendedor para embalagem.
            </p>
            <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-2xl text-xs text-emerald-800 font-medium">
              🎉 As comissões do vendedor e dos afiliados foram liberadas automaticamente!
            </div>
          </div>
        ) : (
          /* Payment Process View */
          <div className="p-5 space-y-4">
            {/* Delivery Address Checkout Section */}
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-gray-800 uppercase tracking-wide">
                  <MapPin className="w-4 h-4 text-[#EE4D2D]" />
                  Endereço de Entrega
                </div>
                <button
                  type="button"
                  onClick={() => setIsEditingAddress(!isEditingAddress)}
                  className="text-xs font-bold text-[#EE4D2D] hover:underline cursor-pointer"
                >
                  {isEditingAddress ? 'Cancelar' : 'Alterar'}
                </button>
              </div>

              {!isEditingAddress ? (
                <div className="text-xs text-gray-600 bg-white p-3 rounded-xl border border-gray-100">
                  <p className="font-semibold text-gray-800">
                    {endereco.rua}, {endereco.numero}
                    {endereco.complemento && ` - ${endereco.complemento}`}
                  </p>
                  <p className="text-[11px] text-gray-500">
                    {endereco.bairro} • {endereco.cidade} - {endereco.estado}
                  </p>
                  <p className="text-[10px] font-mono text-gray-400 mt-0.5">CEP: {endereco.cep}</p>
                </div>
              ) : (
                <div className="space-y-3 bg-white p-3 rounded-xl border border-gray-100 text-xs">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 block">CEP</label>
                      <input
                        type="text"
                        value={endereco.cep}
                        onChange={(e) => setEndereco({ ...endereco, cep: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-orange-200"
                        placeholder="00000-000"
                      />
                    </div>
                    <div className="col-span-2 space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 block">Rua / Logradouro</label>
                      <input
                        type="text"
                        value={endereco.rua}
                        onChange={(e) => setEndereco({ ...endereco, rua: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-orange-200"
                        placeholder="Ex: Avenida Paulista"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 block">Número</label>
                      <input
                        type="text"
                        value={endereco.numero}
                        onChange={(e) => setEndereco({ ...endereco, numero: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-orange-200"
                        placeholder="Ex: 1000"
                      />
                    </div>
                    <div className="col-span-2 space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 block">Complemento</label>
                      <input
                        type="text"
                        value={endereco.complemento || ''}
                        onChange={(e) => setEndereco({ ...endereco, complemento: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-orange-200"
                        placeholder="Apto, Bloco (Opcional)"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 block">Bairro</label>
                      <input
                        type="text"
                        value={endereco.bairro}
                        onChange={(e) => setEndereco({ ...endereco, bairro: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-orange-200"
                        placeholder="Ex: Bela Vista"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 block">Cidade</label>
                      <input
                        type="text"
                        value={endereco.cidade}
                        onChange={(e) => setEndereco({ ...endereco, cidade: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-orange-200"
                        placeholder="Ex: São Paulo"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 block">Estado</label>
                      <select
                        value={endereco.estado}
                        onChange={(e) => setEndereco({ ...endereco, estado: e.target.value })}
                        className="w-full border border-gray-200 rounded-lg px-2 py-1.5 text-xs outline-none focus:ring-1 focus:ring-orange-200 bg-white"
                      >
                        <option value="AC">AC</option>
                        <option value="AL">AL</option>
                        <option value="AP">AP</option>
                        <option value="AM">AM</option>
                        <option value="BA">BA</option>
                        <option value="CE">CE</option>
                        <option value="DF">DF</option>
                        <option value="ES">ES</option>
                        <option value="GO">GO</option>
                        <option value="MA">MA</option>
                        <option value="MT">MT</option>
                        <option value="MS">MS</option>
                        <option value="MG">MG</option>
                        <option value="PA">PA</option>
                        <option value="PB">PB</option>
                        <option value="PR">PR</option>
                        <option value="PE">PE</option>
                        <option value="PI">PI</option>
                        <option value="RJ">RJ</option>
                        <option value="RN">RN</option>
                        <option value="RS">RS</option>
                        <option value="RO">RO</option>
                        <option value="RR">RR</option>
                        <option value="SC">SC</option>
                        <option value="SP">SP</option>
                        <option value="SE">SE</option>
                        <option value="TO">TO</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsEditingAddress(false)}
                    className="w-full py-1.5 bg-[#EE4D2D] text-white font-bold rounded-lg text-[11px] hover:bg-orange-600 transition"
                  >
                    Confirmar Novo Endereço
                  </button>
                </div>
              )}
            </div>

            {/* Payment Method Badge */}
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-2.5 rounded-2xl text-xs font-bold flex items-center justify-center gap-2">
              <Zap className="w-4 h-4 text-emerald-600 fill-emerald-600" /> Formato de Pagamento Único: PIX Instantâneo
            </div>

            <div className="space-y-4">
              {/* Timer Countdown */}
                <div className="bg-orange-50 border border-orange-200 p-3 rounded-2xl flex items-center justify-between text-xs text-orange-950 font-medium">
                  <span className="flex items-center gap-1.5 font-bold">
                    <Clock className="w-4 h-4 text-[#EE4D2D]" /> O PIX expira em:
                  </span>
                  <span className="font-mono text-sm font-black bg-white px-2 py-0.5 rounded border border-orange-200">
                    {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                  </span>
                </div>

                {/* QR Code & Code Box */}
                <div className="bg-white border-2 border-dashed border-gray-200 p-4 rounded-3xl text-center space-y-3">
                  <div className="text-xs text-gray-500">
                    Abra o app do seu banco, copie o código abaixo e utilize a opção <b>PIX Copia e Cola</b> para pagar.
                  </div>

                  {/* Copy Pix String Box */}
                  <div className="relative">
                    <input
                      type="text"
                      readOnly
                      value={pixPayload}
                      className="w-full bg-gray-100 text-gray-700 text-[11px] font-mono p-3 pr-24 rounded-xl border border-gray-200 outline-none select-all"
                    />
                    <button
                      onClick={handleCopyPix}
                      className={`absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                        copiedPix
                          ? 'bg-green-600 text-white'
                          : 'bg-[#EE4D2D] hover:bg-orange-600 text-white'
                      }`}
                    >
                      {copiedPix ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copiar PIX
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Summary Box */}
                <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200 space-y-1 text-xs">
                  <div className="flex justify-between text-gray-600">
                    <span>Itens ({items.length}):</span>
                    <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Frete:</span>
                    <span>{frete === 0 ? 'GRÁTIS' : `R$ ${frete.toFixed(2).replace('.', ',')}`}</span>
                  </div>
                  {desconto > 0 && (
                    <div className="flex justify-between text-emerald-600 font-bold">
                      <span>Desconto:</span>
                      <span>- R$ {desconto.toFixed(2).replace('.', ',')}</span>
                    </div>
                  )}
                  <div className="border-t border-gray-200 pt-1.5 flex justify-between font-black text-sm text-gray-900">
                    <span>Total a Pagar no PIX:</span>
                    <span className="text-[#EE4D2D]">R$ {valorTotal.toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>
              </div>
          </div>
        )}
      </div>
    </div>
  );
};
