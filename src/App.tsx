import React, { useState, useEffect } from 'react';
import { 
  Product, 
  CartItem, 
  Order, 
  UserProfile, 
  AffiliateStats, 
  Coupon,
  Review
} from './types';
import { 
  getStoredProducts, 
  saveStoredProducts, 
  getStoredCart, 
  saveStoredCart, 
  getStoredOrders, 
  saveStoredOrders, 
  getStoredUser, 
  saveStoredUser, 
  getStoredAffiliateStats, 
  saveStoredAffiliateStats,
  dedupeProducts
} from './utils/storage';
import { getPixFeeForAvailableBalance } from './utils/pix';

import { Header } from './components/Header';
import { HeroBanners } from './components/HeroBanners';
import { CategoryNav } from './components/CategoryNav';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartModal } from './components/CartModal';
import { PixCheckoutModal } from './components/PixCheckoutModal';
import { AffiliateDashboard } from './components/AffiliateDashboard';
import { SellerDashboard } from './components/SellerDashboard';
import { OrdersModal } from './components/OrdersModal';
import { ChatModal } from './components/ChatModal';
import { AccountModal } from './components/AccountModal';
import { LiveSellerFeed } from './components/LiveSellerFeed';
import { TelegramModal } from './components/TelegramModal';
import { TelegramBanner } from './components/TelegramBanner';
import { TelegramFloatingButton } from './components/TelegramFloatingButton';
import { ShopeeStorefrontBanner } from './components/ShopeeStorefrontBanner';
import { getRandomBuyer } from './data/liveBuyers';
import { Flame, Sparkles, Filter, CheckCircle, Zap, Tag, RefreshCw, ShoppingBag, X } from 'lucide-react';

export default function App() {
  // App Core State - Persistent in LocalStorage
  const [products, setProducts] = useState<Product[]>(() => getStoredProducts());
  const [cart, setCart] = useState<CartItem[]>(() => getStoredCart());
  const [orders, setOrders] = useState<Order[]>(() => getStoredOrders());
  const [user, setUser] = useState<UserProfile>(() => getStoredUser());
  const [affiliateStats, setAffiliateStats] = useState<AffiliateStats>(() => getStoredAffiliateStats());

  // UI Navigation State
  const [activeTab, setActiveTab] = useState<'home' | 'afiliado' | 'vendedor' | 'pedidos'>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('Geral');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Pull to Refresh State
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isPulling, setIsPulling] = useState(false);

  const touchStartY = React.useRef(0);
  const isPullActive = React.useRef(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (window.scrollY === 0 && !isRefreshing && activeTab === 'home') {
      touchStartY.current = e.touches[0].clientY;
      isPullActive.current = true;
      setIsPulling(true);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isPullActive.current) return;
    const currentY = e.touches[0].clientY;
    const diff = currentY - touchStartY.current;

    if (diff > 0) {
      const resistanceDistance = Math.min(120, Math.pow(diff, 0.8) * 1.5);
      setPullDistance(resistanceDistance);
      if (e.cancelable) {
        e.preventDefault();
      }
    } else {
      setPullDistance(0);
    }
  };

  const handleTouchEnd = () => {
    if (!isPullActive.current) return;
    isPullActive.current = false;
    setIsPulling(false);

    if (pullDistance > 60) {
      setPullDistance(60);
      handleRefreshProducts();
    } else {
      setPullDistance(0);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (window.scrollY === 0 && !isRefreshing && activeTab === 'home') {
      touchStartY.current = e.clientY;
      isPullActive.current = true;
      setIsPulling(true);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPullActive.current) return;
    const currentY = e.clientY;
    const diff = currentY - touchStartY.current;

    if (diff > 0) {
      const resistanceDistance = Math.min(120, Math.pow(diff, 0.8) * 1.5);
      setPullDistance(resistanceDistance);
    } else {
      setPullDistance(0);
    }
  };

  const handleMouseUpOrLeave = () => {
    if (!isPullActive.current) return;
    isPullActive.current = false;
    setIsPulling(false);

    if (pullDistance > 60) {
      setPullDistance(60);
      handleRefreshProducts();
    } else {
      setPullDistance(0);
    }
  };

  const handleRefreshProducts = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      const refreshedList = products.map((prod) => {
        const changePercent = (Math.random() * 6 - 3) / 100;
        const newPrice = Math.max(5, Number((prod.preco * (1 + changePercent)).toFixed(2)));
        const extraSales = Math.floor(Math.random() * 4);
        return {
          ...prod,
          preco: newPrice,
          vendasCount: prod.vendasCount + extraSales,
          flashSale: Math.random() > 0.8 ? !prod.flashSale : prod.flashSale
        };
      });

      const shuffled = [...refreshedList].sort(() => Math.random() - 0.5);
      updateProducts(shuffled);
      setIsRefreshing(false);
      setPullDistance(0);
      showToast('🛍️ Shopee BR: Catálogo atualizado com sucesso!');
    }, 1500);
  };

  // Modals
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isPixModalOpen, setIsPixModalOpen] = useState<boolean>(false);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [isAccountOpen, setIsAccountOpen] = useState<boolean>(false);
  const [isTelegramModalOpen, setIsTelegramModalOpen] = useState<boolean>(false);
  const [telegramUrl, setTelegramUrl] = useState<string>(() => {
    const saved = localStorage.getItem('shopee_telegram_url');
    if (!saved || saved === 'https://t.me/shopee_achadinhos_oficial') {
      localStorage.setItem('shopee_telegram_url', 'https://t.me/shoopeahadinhos26');
      return 'https://t.me/shoopeahadinhos26';
    }
    return saved;
  });
  const [shopeeStorefrontUrl, setShopeeStorefrontUrl] = useState<string>(() => {
    return localStorage.getItem('shopee_storefront_url') || 'https://collshp.com/shoopee2b31?view=storefront';
  });
  const [checkoutItems, setCheckoutItems] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [autoLiveCustomerPurchases, setAutoLiveCustomerPurchases] = useState<boolean>(true);

  const handleUpdateTelegramUrl = (newUrl: string) => {
    setTelegramUrl(newUrl);
    localStorage.setItem('shopee_telegram_url', newUrl);
    showToast('Link do Telegram atualizado com sucesso!');
  };

  const handleUpdateShopeeStorefrontUrl = (newUrl: string) => {
    setShopeeStorefrontUrl(newUrl);
    localStorage.setItem('shopee_storefront_url', newUrl);
    showToast('Link da Loja Parceria Shopee atualizado com sucesso!');
  };

  const handleUserChange = (newUser: UserProfile) => {
    setUser(newUser);
    saveStoredUser(newUser);
  };

  // Initialize Data from LocalStorage
  useEffect(() => {
    setProducts(getStoredProducts());
    setCart(getStoredCart());
    setOrders(getStoredOrders());
    setUser(getStoredUser());
    setAffiliateStats(getStoredAffiliateStats());
  }, []);

  // Save changes to persistence
  const updateProducts = (newProducts: Product[]) => {
    const deduped = dedupeProducts(newProducts);
    setProducts(deduped);
    saveStoredProducts(deduped);
  };

  const handleAddReview = (productId: string, rating: number, comment: string) => {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      userName: user.nome || 'Cliente Shopee BR',
      rating,
      date: new Date().toLocaleDateString('pt-BR'),
      comment
    };

    const updatedProducts = products.map((prod) => {
      if (prod.id === productId) {
        const currentReviews = prod.reviews || [];
        const updatedReviews = [newReview, ...currentReviews];
        const totalRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
        const newAverageRating = Number((totalRating / updatedReviews.length).toFixed(1));
        
        const updatedProd = {
          ...prod,
          reviews: updatedReviews,
          reviewsCount: updatedReviews.length,
          rating: newAverageRating
        };

        if (selectedProduct && selectedProduct.id === productId) {
          setSelectedProduct(updatedProd);
        }

        return updatedProd;
      }
      return prod;
    });

    updateProducts(updatedProducts);
    showToast('Agradecemos sua avaliação!');
  };

  const updateCart = (newCart: CartItem[]) => {
    setCart(newCart);
    saveStoredCart(newCart);
  };

  const updateOrders = (newOrders: Order[]) => {
    setOrders(newOrders);
    saveStoredOrders(newOrders);
  };

  const updateAffiliate = (newStats: AffiliateStats) => {
    setAffiliateStats(newStats);
    saveStoredAffiliateStats(newStats);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Cart Operations
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    const existingIndex = cart.findIndex((item) => item.product.id === product.id);
    let newCart: CartItem[];

    if (existingIndex > -1) {
      newCart = [...cart];
      newCart[existingIndex].quantidade += quantity;
    } else {
      newCart = [...cart, { product, quantidade: quantity, selecionado: true }];
    }

    updateCart(newCart);
    showToast(`"${product.nome}" adicionado ao carrinho!`);
  };

  const handleUpdateQuantity = (productId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    const newCart = cart.map((item) =>
      item.product.id === productId ? { ...item, quantidade: newQty } : item
    );
    updateCart(newCart);
  };

  const handleRemoveFromCart = (productId: string) => {
    const newCart = cart.filter((item) => item.product.id !== productId);
    updateCart(newCart);
  };

  const handleToggleSelectItem = (productId: string) => {
    const newCart = cart.map((item) =>
      item.product.id === productId ? { ...item, selecionado: !item.selecionado } : item
    );
    updateCart(newCart);
  };

  // Immediate Buy with PIX
  const handleBuyNowPix = (product: Product, quantity: number = 1) => {
    const item: CartItem = { product, quantidade: quantity, selecionado: true };
    setCheckoutItems([item]);
    setIsPixModalOpen(true);
  };

  // Proceed to Checkout from Cart Drawer
  const handleProceedToCheckoutFromCart = (coupon: Coupon | null) => {
    const selected = cart.filter((item) => item.selecionado);
    if (selected.length === 0) return;
    setCheckoutItems(selected);
    setAppliedCoupon(coupon);
    setIsPixModalOpen(true);
  };

  // Order Completed Event Handler
  const handleOrderCompleted = (newOrder: Order) => {
    const newOrders = [newOrder, ...orders];
    updateOrders(newOrders);

    // Remove checked items from cart
    const remainingCart = cart.filter((item) => !item.selecionado);
    updateCart(remainingCart);

    // Update Affiliate Stats automatically
    const totalComissãoGanha = newOrder.itens.reduce((acc, item) => {
      return acc + item.product.preco * item.quantidade * (item.product.comissaoPercent / 100);
    }, 0);

    const updatedAffiliate: AffiliateStats = {
      ...affiliateStats,
      saldoDisponivel: affiliateStats.saldoDisponivel + totalComissãoGanha,
      totalVendas: affiliateStats.totalVendas + 1,
      historicoComissoes: [
        {
          id: `com-${Date.now()}`,
          produtoNome: newOrder.itens[0]?.product.nome || 'Pedido Shopee BR',
          valorComissao: totalComissãoGanha,
          data: new Date().toLocaleDateString('pt-BR'),
          status: 'Liberado'
        },
        ...affiliateStats.historicoComissoes
      ]
    };
    updateAffiliate(updatedAffiliate);

    // Update Product Sales Counts
    const updatedProducts = products.map((prod) => {
      const itemInOrder = newOrder.itens.find((i) => i.product.id === prod.id);
      if (itemInOrder) {
        return {
          ...prod,
          vendasCount: prod.vendasCount + itemInOrder.quantidade,
          estoque: Math.max(0, prod.estoque - itemInOrder.quantidade)
        };
      }
      return prod;
    });
    updateProducts(updatedProducts);

    setIsPixModalOpen(false);
    showToast('🎉 Pagamento PIX Aprovado! Pedido registrado em Meus Pedidos.');
  };

  // Seller Product Addition
  const handleAddProductBySeller = (
    newProdData: Omit<Product, 'id' | 'vendasCount' | 'rating' | 'reviewsCount' | 'criadoEm'>
  ) => {
    const newProduct: Product = {
      ...newProdData,
      id: `prod-${Date.now()}`,
      vendasCount: 0,
      rating: 5.0,
      reviewsCount: 1,
      criadoEm: Date.now()
    };
    const newProductsList = [newProduct, ...products];
    updateProducts(newProductsList);
  };

  const handleAddNewLiveProduct = (newProd: Product) => {
    const newProductsList = [newProd, ...products];
    updateProducts(newProductsList);
  };

  const handleDeleteProductBySeller = (productId: string) => {
    const newProductsList = products.filter((p) => p.id !== productId);
    updateProducts(newProductsList);
    showToast('Produto excluído com sucesso.');
  };

  // Affiliate Payout
  const handleRequestAffiliatePayout = (valor: number, chavePix: string) => {
    const fee = getPixFeeForAvailableBalance(affiliateStats.saldoDisponivel);
    const updated: AffiliateStats = {
      ...affiliateStats,
      saldoDisponivel: Math.max(0, affiliateStats.saldoDisponivel - valor - fee),
      historicoSaques: [
        {
          id: `saq-${Date.now()}`,
          valor,
          taxa: fee,
          chavePix: chavePix.replace(/(.{3}).*(.{2})/, '$1***$2'),
          data: new Date().toLocaleDateString('pt-BR'),
          status: 'Concluído'
        },
        ...affiliateStats.historicoSaques
      ]
    };
    updateAffiliate(updated);
  };

  // Live Real-Person Customer Purchase & Real-Time Affiliate Commission Handler
  const handleCustomerPurchase = (targetProduct?: Product) => {
    if (!products || products.length === 0) return;
    const prodToBuy = targetProduct || products[Math.floor(Math.random() * products.length)];
    const buyer = getRandomBuyer();
    const comissao = (prodToBuy.preco * (prodToBuy.comissaoPercent || 10)) / 100;
    const timestampStr = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    // Update product sales count
    const updatedProducts = products.map((p) => {
      if (p.id === prodToBuy.id) {
        return { ...p, vendasCount: p.vendasCount + 1 };
      }
      return p;
    });
    updateProducts(updatedProducts);

    // Update affiliate stats in real-time
    const updatedAffiliate: AffiliateStats = {
      ...affiliateStats,
      saldoDisponivel: affiliateStats.saldoDisponivel + comissao,
      totalVendas: affiliateStats.totalVendas + 1,
      historicoComissoes: [
        {
          id: `com-live-${Date.now()}`,
          produtoNome: prodToBuy.nome,
          valorComissao: comissao,
          data: `Hoje às ${timestampStr}`,
          status: 'Liberado'
        },
        ...affiliateStats.historicoComissoes
      ]
    };
    updateAffiliate(updatedAffiliate);
  };

  // Auto customer purchase background timer (updates commissions live)
  useEffect(() => {
    if (!autoLiveCustomerPurchases || products.length === 0) return;

    const timer = setInterval(() => {
      handleCustomerPurchase();
    }, 18000);

    return () => clearInterval(timer);
  }, [autoLiveCustomerPurchases, products, affiliateStats]);

  // Filtered Products for Marketplace Home
  const filteredProducts = dedupeProducts(
    products.filter((p) => {
      const matchesCategory =
        selectedCategory === 'Geral' || p.categoria.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        p.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.categoria.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.vendedorNome.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    })
  );

  const flashSaleProducts = dedupeProducts(products.filter((p) => p.flashSale || p.precoOriginal));

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans antialiased text-gray-900 pb-16">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-gray-900 text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-2xl border border-gray-700 flex items-center gap-2 animate-bounce">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          {toastMessage}
        </div>
      )}

      {/* Main Header */}
      <Header
        user={user}
        cart={cart}
        orders={orders}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenChat={() => setIsChatOpen(true)}
        onUserLoginToggle={() => {
          setIsAccountOpen(true);
        }}
        onOpenTelegramModal={() => setIsTelegramModalOpen(true)}
        shopeeStorefrontUrl={shopeeStorefrontUrl}
      />

      {/* Tab Switcher Body */}
      {activeTab === 'home' && (
        <div className="relative overflow-hidden min-h-[500px]">
          {/* Pull to Refresh Indicator Container */}
          <div 
            className="absolute top-0 left-0 right-0 flex flex-col items-center justify-center text-center transition-all duration-200 pointer-events-none z-40"
            style={{
              height: `${pullDistance}px`,
              opacity: pullDistance > 10 ? Math.min(1, pullDistance / 60) : 0,
            }}
          >
            <div className="flex flex-col items-center justify-center gap-1.5 p-3">
              {isRefreshing ? (
                <div className="flex items-center gap-2 bg-[#EE4D2D] text-white px-4 py-2 rounded-full shadow-lg font-black text-xs animate-pulse pointer-events-auto">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Atualizando catálogo...</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isRefreshing) {
                      setPullDistance(60);
                      handleRefreshProducts();
                    }
                  }}
                  className="pointer-events-auto flex flex-col items-center gap-1 bg-white border border-orange-100 text-[#EE4D2D] px-4 py-2.5 rounded-2xl shadow-md font-bold text-xs hover:bg-orange-50 transition active:scale-95 cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <RefreshCw className={`w-4 h-4 transition-transform duration-200 ${pullDistance > 60 ? 'rotate-180 scale-110' : ''}`} />
                    <span>
                      {pullDistance > 60 ? 'Solte para atualizar!' : 'Puxe para atualizar...'}
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-400">Arraste para baixo ou clique para atualizar</span>
                </button>
              )}
            </div>
          </div>

          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
            style={{
              transform: `translateY(${pullDistance}px)`,
              transition: isPulling ? 'none' : 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
              cursor: isPulling ? 'grabbing' : 'default'
            }}
            className="select-none"
          >
            <main className="space-y-6">
          {/* Hero Carousel & Vouchers */}
          <HeroBanners onSelectCoupon={(code) => showToast(`Cupom ${code} copiado para usar no carrinho!`)} />

          {/* Shopee Storefront Partnership Banner */}
          <div className="max-w-7xl mx-auto px-4">
            <ShopeeStorefrontBanner
              storefrontUrl={shopeeStorefrontUrl}
            />
          </div>

          {/* Official Telegram Group Banner */}
          <div className="max-w-7xl mx-auto px-4">
            <TelegramBanner
              telegramUrl={telegramUrl}
              onOpenModal={() => setIsTelegramModalOpen(true)}
            />
          </div>

          {/* Live Seller Feed Stream - Other sellers publishing products */}
          <div className="max-w-7xl mx-auto px-4">
            <LiveSellerFeed
              products={products}
              onAddNewLiveProduct={handleAddNewLiveProduct}
              onSelectProduct={setSelectedProduct}
            />
          </div>

          {/* Category Pills Nav */}
          <CategoryNav
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          {/* Flash Deals Row */}
          {flashSaleProducts.length > 0 && selectedCategory === 'Geral' && !searchTerm && (
            <div className="max-w-7xl mx-auto px-4">
              <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-3xl p-5 text-white shadow-md space-y-4">
                <div className="flex items-center justify-between border-b border-white/20 pb-3">
                  <div className="flex items-center gap-2">
                    <Flame className="w-6 h-6 text-yellow-300 fill-current animate-pulse" />
                    <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight">
                      Ofertas Relâmpago Shopee BR
                    </h3>
                  </div>
                  <span className="text-xs font-bold bg-yellow-300 text-red-950 px-3 py-1 rounded-full shadow">
                    Até 70% OFF
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                  {flashSaleProducts.slice(0, 4).map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onSelect={setSelectedProduct}
                      onAddToCart={handleAddToCart}
                      onBuyNowPix={handleBuyNowPix}
                      userUid={user.uid}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Main Marketplace Catalog Grid */}
          <div className="max-w-7xl mx-auto px-4 space-y-4">
            <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-[#EE4D2D] rounded-full"></span>
                <h3 className="text-base sm:text-lg font-black text-gray-900">
                  {searchTerm ? `Resultados para "${searchTerm}"` : (selectedCategory === 'Geral' ? 'Descobertas do Dia' : `Categoria: ${selectedCategory}`)}
                </h3>
                <span className="text-xs text-gray-400 font-semibold">
                  ({filteredProducts.length} produtos encontrados)
                </span>
              </div>

              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="text-xs font-bold text-[#EE4D2D] hover:underline cursor-pointer"
                >
                  Limpar Busca
                </button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center space-y-3 border border-gray-200">
                <Filter className="w-12 h-12 text-gray-300 mx-auto" />
                <h4 className="font-bold text-gray-800 text-base">Nenhum produto encontrado</h4>
                <p className="text-xs text-gray-500">Tente buscar por outros termos ou selecione outra categoria.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 gap-3 sm:gap-5">
                {filteredProducts.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onSelect={setSelectedProduct}
                    onAddToCart={handleAddToCart}
                    onBuyNowPix={handleBuyNowPix}
                    userUid={user.uid}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
          </div>
        </div>
      )}

      {activeTab === 'afiliado' && (
        <AffiliateDashboard
          stats={affiliateStats}
          products={products}
          user={user}
          onRequestPayout={handleRequestAffiliatePayout}
          onSimulateCustomerPurchase={handleCustomerPurchase}
          telegramUrl={telegramUrl}
          onUpdateTelegramUrl={handleUpdateTelegramUrl}
          shopeeStorefrontUrl={shopeeStorefrontUrl}
          onUpdateShopeeStorefrontUrl={handleUpdateShopeeStorefrontUrl}
        />
      )}

      {activeTab === 'vendedor' && (
        <SellerDashboard
          products={products}
          user={user}
          onAddProduct={handleAddProductBySeller}
          onDeleteProduct={handleDeleteProductBySeller}
          orders={orders}
          onAddNewLiveProduct={handleAddNewLiveProduct}
          onSelectProduct={setSelectedProduct}
        />
      )}

      {activeTab === 'pedidos' && (
        <OrdersModal
          orders={orders}
          onPayPixAgain={(ord) => {
            setCheckoutItems(ord.itens);
            setIsPixModalOpen(true);
          }}
          onUpdateOrders={updateOrders}
        />
      )}

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNowPix={handleBuyNowPix}
        userUid={user.uid}
        onOpenChatWithSeller={(sName) => setIsChatOpen(true)}
        onAddReview={handleAddReview}
        onDeleteProduct={handleDeleteProductBySeller}
      />

      {/* Cart Drawer Modal */}
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onToggleSelectItem={handleToggleSelectItem}
        onProceedToCheckout={handleProceedToCheckoutFromCart}
      />

      {/* Instant PIX Checkout Modal */}
      <PixCheckoutModal
        isOpen={isPixModalOpen}
        onClose={() => setIsPixModalOpen(false)}
        items={checkoutItems}
        appliedCoupon={appliedCoupon}
        onOrderCompleted={handleOrderCompleted}
        user={user}
      />

      {/* Live Chat Modal */}
      <ChatModal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />

      {/* Account Profile / Create Account / Switch Account Modal */}
      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        currentUser={user}
        onUserChange={handleUserChange}
        showToast={showToast}
      />

      {/* Floating Telegram Action Button */}
      <TelegramFloatingButton
        onOpenModal={() => setIsTelegramModalOpen(true)}
        telegramUrl={telegramUrl}
      />

      {/* Telegram Group Modal */}
      <TelegramModal
        isOpen={isTelegramModalOpen}
        onClose={() => setIsTelegramModalOpen(false)}
        telegramUrl={telegramUrl}
        onUpdateTelegramUrl={handleUpdateTelegramUrl}
      />

      {/* Footer */}
      <footer className="mt-16 bg-gray-900 text-gray-400 text-xs py-10 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-2">
            <h5 className="font-bold text-white text-sm">Marketplace BR • Shopee Like</h5>
            <p className="leading-relaxed text-gray-400">
              A plataforma de e-commerce brasileira mais completa com ofertas relâmpago, cupons de frete grátis, sistema de afiliados e pagamentos instantâneos via PIX.
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-white text-sm">Atendimento ao Cliente</h5>
            <ul className="space-y-1">
              <li>Central de Ajuda Shopee BR</li>
              <li>Garantia Mercado BR</li>
              <li>Como Comprar no PIX</li>
              <li>Rastreamento de Entregas</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-white text-sm">Central do Vendedor & Afiliados</h5>
            <ul className="space-y-1">
              <li>Cadastre seus Produtos</li>
              <li>Programa de Afiliados (10%-15%)</li>
              <li>Saque PIX sem taxas</li>
              <li>Regras de Comissão</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h5 className="font-bold text-white text-sm">Pagamento Seguro</h5>
            <div className="flex items-center gap-2 pt-1">
              <span className="bg-[#EE4D2D] text-white font-black px-2 py-1 rounded text-xs">PIX (Instantâneo)</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 pt-8 mt-8 border-t border-gray-800 text-center text-[11px] text-gray-500">
          © 2026 Marketplace BR (Shopee Like). Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}
