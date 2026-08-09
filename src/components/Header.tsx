import React from 'react';
import { 
  ShoppingBag, 
  Search, 
  ShoppingCart, 
  User, 
  Store, 
  Award, 
  Package, 
  Sparkles, 
  MessageCircle,
  Truck,
  ShieldCheck,
  Zap,
  LogOut,
  Send
} from 'lucide-react';
import { UserProfile, CartItem, Order } from '../types';

interface HeaderProps {
  user: UserProfile;
  cart: CartItem[];
  orders: Order[];
  searchTerm: string;
  onSearchChange: (value: string) => void;
  activeTab: 'home' | 'afiliado' | 'vendedor' | 'pedidos';
  setActiveTab: (tab: 'home' | 'afiliado' | 'vendedor' | 'pedidos') => void;
  onOpenCart: () => void;
  onOpenChat: () => void;
  onUserLoginToggle: () => void;
  onOpenTelegramModal?: () => void;
  shopeeStorefrontUrl?: string;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  cart,
  orders,
  searchTerm,
  onSearchChange,
  activeTab,
  setActiveTab,
  onOpenCart,
  onOpenChat,
  onUserLoginToggle,
  onOpenTelegramModal,
  shopeeStorefrontUrl = 'https://collshp.com/shoopee2b31?view=storefront',
}) => {
  const totalCartCount = cart.reduce((acc, item) => acc + item.quantidade, 0);
  const pendingOrdersCount = orders.filter(o => o.status === 'Aguardando Pagamento' || o.status === 'Processando' || o.status === 'Enviado').length;

  return (
    <header className="sticky top-0 z-40 bg-[#EE4D2D] text-white shadow-md">
      {/* Top Thin Notification Bar */}
      <div className="bg-[#D03E22] text-xs py-1.5 px-4 text-center font-medium flex items-center justify-between max-w-7xl mx-auto border-b border-orange-600/30">
        <div className="hidden sm:flex items-center gap-4 text-orange-100">
          <span className="flex items-center gap-1">
            <Store className="w-3.5 h-3.5" /> Central do Vendedor
          </span>
          <span className="flex items-center gap-1">
            <Award className="w-3.5 h-3.5" /> Torne-se um Afiliado (Ganhe até 15%)
          </span>
          {onOpenTelegramModal && (
            <button
              type="button"
              onClick={onOpenTelegramModal}
              className="flex items-center gap-1 text-sky-200 hover:text-white font-bold transition bg-sky-500/20 px-2 py-0.5 rounded border border-sky-400/30 cursor-pointer"
            >
              <Send className="w-3 h-3 fill-current text-sky-300" /> Grupo Telegram (Ofertas)
            </button>
          )}
        </div>
        <div className="flex items-center gap-4 mx-auto sm:mx-0">
          <span className="flex items-center gap-1 text-yellow-300 font-semibold">
            <Truck className="w-3.5 h-3.5" /> Frete Grátis com Cupom
          </span>
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> Garantia Shopee BR
          </span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <button 
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-2 group text-left cursor-pointer"
        >
          <div className="bg-white text-[#EE4D2D] p-2 rounded-xl shadow-inner group-hover:scale-105 transition-transform flex items-center justify-center">
            <ShoppingBag className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-xl sm:text-2xl font-black tracking-tight leading-none text-white">
                Marketplace<span className="text-yellow-300">BR</span>
              </span>
              <span className="bg-yellow-400 text-orange-950 text-[10px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                Shopee Like
              </span>
            </div>
            <p className="text-[10px] text-orange-100 font-medium">
              Oficial • Menor Preço & Comissão
            </p>
          </div>
        </button>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl relative hidden md:block">
          <div className="relative flex items-center">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar produtos, marcas, lojas ou ofertas relâmpago..."
              className="w-full bg-white text-gray-800 placeholder-gray-400 text-sm py-2.5 pl-4 pr-12 rounded-lg shadow-inner outline-none focus:ring-2 focus:ring-yellow-400 transition"
            />
            <button 
              className="absolute right-1.5 bg-[#EE4D2D] hover:bg-orange-600 text-white p-1.5 rounded-md transition cursor-pointer flex items-center justify-center"
              title="Buscar"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
          {/* Quick search tags */}
          <div className="flex items-center gap-3 text-[11px] text-orange-100 mt-1 pl-1 font-normal overflow-hidden whitespace-nowrap">
            <span className="opacity-80">Em alta:</span>
            <button onClick={() => onSearchChange('Bluetooth')} className="hover:text-yellow-300">Fone Bluetooth</button>
            <button onClick={() => onSearchChange('Smartwatch')} className="hover:text-yellow-300">Smartwatch</button>
            <button onClick={() => onSearchChange('Camiseta')} className="hover:text-yellow-300">Camisetas DryFit</button>
            <button onClick={() => onSearchChange('Projetor')} className="hover:text-yellow-300">Projetor Galáxia</button>
          </div>
        </div>

        {/* Action Buttons & User Menu */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Cart Icon */}
          <button
            onClick={onOpenCart}
            className="relative p-2 text-white hover:bg-orange-600/50 rounded-xl transition cursor-pointer flex items-center gap-1.5"
            title="Ver Carrinho"
          >
            <ShoppingCart className="w-6 h-6" />
            <span className="hidden lg:inline text-xs font-bold">Carrinho</span>
            {totalCartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-yellow-400 text-orange-950 text-xs font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#EE4D2D] animate-bounce">
                {totalCartCount}
              </span>
            )}
          </button>

          {/* Chat Icon */}
          <button
            onClick={onOpenChat}
            className="relative p-2 text-white hover:bg-orange-600/50 rounded-xl transition cursor-pointer flex items-center gap-1.5"
            title="Chat com Vendedor"
          >
            <MessageCircle className="w-6 h-6" />
            <span className="hidden lg:inline text-xs font-bold">Chat</span>
          </button>

          {/* User Profile / Status */}
          <button
            onClick={onUserLoginToggle}
            className="flex items-center gap-2 bg-orange-600/40 hover:bg-orange-600/60 p-1.5 pl-2 rounded-xl border border-orange-400/30 text-white text-left cursor-pointer transition group"
            title="Gerenciar Conta / Criar Conta"
          >
            <img 
              src={user.avatar} 
              alt={user.nome} 
              className="w-8 h-8 rounded-full object-cover border border-white transition group-hover:scale-105"
            />
            <div className="hidden xl:block text-left pr-1">
              <p className="text-xs font-bold truncate max-w-[100px]">{user.nome}</p>
              <p className="text-[10px] text-yellow-300 font-semibold flex items-center gap-0.5">
                <Sparkles className="w-2.5 h-2.5 animate-pulse" /> Nível Ouro
              </p>
            </div>
            <div
              className="text-xs text-orange-100 group-hover:text-white p-1 bg-orange-700/20 group-hover:bg-orange-700/50 rounded transition"
            >
              <User className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Header */}
      <div className="bg-[#D03E22] border-t border-orange-500/20 px-4 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs sm:text-sm font-semibold overflow-x-auto no-scrollbar gap-2 sm:gap-6">
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'home'
                  ? 'bg-white text-[#EE4D2D] shadow font-bold'
                  : 'text-white hover:bg-orange-600/50'
              }`}
            >
              <Zap className="w-4 h-4 fill-current text-yellow-400" />
              Início & Ofertas
            </button>

            <button
              onClick={() => setActiveTab('afiliado')}
              className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'afiliado'
                  ? 'bg-white text-[#EE4D2D] shadow font-bold'
                  : 'text-white hover:bg-orange-600/50'
              }`}
            >
              <Award className="w-4 h-4 text-yellow-300" />
              Painel do Afiliado
              <span className="bg-green-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                10%-15%
              </span>
            </button>

            <button
              onClick={() => setActiveTab('vendedor')}
              className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'vendedor'
                  ? 'bg-white text-[#EE4D2D] shadow font-bold'
                  : 'text-white hover:bg-orange-600/50'
              }`}
            >
              <Store className="w-4 h-4 text-orange-200" />
              Central do Vendedor
            </button>

            <button
              onClick={() => setActiveTab('pedidos')}
              className={`px-3 py-1.5 rounded-lg transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer relative ${
                activeTab === 'pedidos'
                  ? 'bg-white text-[#EE4D2D] shadow font-bold'
                  : 'text-white hover:bg-orange-600/50'
              }`}
            >
              <Package className="w-4 h-4" />
              Meus Pedidos
              {pendingOrdersCount > 0 && (
                <span className="bg-yellow-400 text-orange-950 text-[10px] font-black px-1.5 rounded-full">
                  {pendingOrdersCount}
                </span>
              )}
            </button>
          </div>

          {/* Guarantee banner snippet, Shopee Storefront & Telegram shortcut */}
          <div className="hidden lg:flex items-center gap-2.5 text-xs text-orange-100 font-medium">
            <a
              href={shopeeStorefrontUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-yellow-400 hover:bg-yellow-300 text-orange-950 font-black px-3 py-1 rounded-lg shadow-sm flex items-center gap-1.5 transition cursor-pointer active:scale-95"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Loja Oficial Shopee 🛍️</span>
            </a>
            {onOpenTelegramModal && (
              <button
                type="button"
                onClick={onOpenTelegramModal}
                className="bg-white/20 hover:bg-white/30 text-white font-extrabold px-3 py-1 rounded-lg border border-white/30 flex items-center gap-1.5 transition cursor-pointer active:scale-95"
              >
                <Send className="w-3.5 h-3.5 fill-current text-sky-200" />
                <span>Grupo Telegram</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Search Input */}
      <div className="p-2 bg-[#D03E22] md:hidden">
        <div className="relative flex items-center">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar na Marketplace BR..."
            className="w-full bg-white text-gray-800 text-xs py-2 pl-3 pr-8 rounded-md outline-none"
          />
          <Search className="w-4 h-4 text-gray-400 absolute right-2.5" />
        </div>
      </div>
    </header>
  );
};
