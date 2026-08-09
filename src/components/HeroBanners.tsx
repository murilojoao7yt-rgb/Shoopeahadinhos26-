import React, { useState, useEffect } from 'react';
import { Truck, Ticket, Flame, Clock, ChevronRight, ShieldCheck, ArrowRight } from 'lucide-react';

interface HeroBannersProps {
  onSelectCoupon: (code: string) => void;
}

export const HeroBanners: React.FC<HeroBannersProps> = ({ onSelectCoupon }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 28, seconds: 45 });

  const banners = [
    {
      id: 1,
      title: 'SUPER DIA DO FRETE GRÁTIS',
      subtitle: 'Cupons de frete sem valor mínimo para todo o Brasil!',
      code: 'FRETEGRATIS',
      bg: 'from-orange-600 via-rose-600 to-red-600',
      badge: 'OFERTA LIMITADA',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 2,
      title: 'SEMANA DOS ELETRÔNICOS',
      subtitle: 'Fones, Smartwatches e Gadgets com até 70% OFF + PIX Instantâneo',
      code: 'SHOPEE10',
      bg: 'from-amber-500 via-orange-600 to-red-700',
      badge: '70% OFF',
      image: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 3,
      title: 'GANHE DINHEIRO COMO AFILIADO',
      subtitle: 'Divulgue produtos e ganhe de 10% a 15% de comissão direta no PIX',
      code: 'BEMVINDO20',
      bg: 'from-emerald-600 via-teal-600 to-cyan-700',
      badge: 'SISTEMA DE AFILIADOS',
      image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const countdown = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(countdown);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 space-y-4">
      {/* Banner Main Carousel & Secondary Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main Banner Slide (2 Columns on Large Screens) */}
        <div className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-lg border border-orange-200 min-h-[220px] sm:min-h-[260px] flex items-center">
          {banners.map((slide, idx) => (
            <div
              key={slide.id}
              className={`absolute inset-0 bg-gradient-to-r ${slide.bg} text-white p-6 sm:p-8 flex items-center justify-between transition-opacity duration-700 ${
                idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <div className="max-w-md z-10 space-y-2 sm:space-y-3">
                <span className="inline-flex items-center gap-1 bg-yellow-400 text-orange-950 font-black text-xs px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
                  <Flame className="w-3.5 h-3.5 fill-current" /> {slide.badge}
                </span>
                <h2 className="text-xl sm:text-3xl font-black leading-tight tracking-tight drop-shadow">
                  {slide.title}
                </h2>
                <p className="text-xs sm:text-sm text-orange-100 font-medium">
                  {slide.subtitle}
                </p>
                <div className="pt-1 flex items-center gap-3">
                  <button
                    onClick={() => onSelectCoupon(slide.code)}
                    className="bg-white text-[#EE4D2D] hover:bg-yellow-300 hover:text-orange-950 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm shadow-md transition flex items-center gap-2 cursor-pointer"
                  >
                    Resgatar Cupom <Ticket className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono bg-black/30 px-2.5 py-1.5 rounded-lg border border-white/20">
                    CÓD: <b>{slide.code}</b>
                  </span>
                </div>
              </div>

              {/* Decorative Slide Image */}
              <div className="hidden sm:block w-48 h-48 rounded-2xl overflow-hidden border-2 border-white/30 shadow-2xl rotate-2 transform hover:rotate-0 transition">
                <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
              </div>
            </div>
          ))}

          {/* Carousel Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {banners.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === currentSlide ? 'bg-white w-6' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Side Promo Card - Flash Deals Countdown */}
        <div className="bg-gradient-to-br from-red-600 to-orange-600 rounded-2xl p-5 text-white shadow-lg border border-red-400/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider bg-yellow-400 text-red-950 px-2.5 py-1 rounded-full shadow">
                <Clock className="w-3.5 h-3.5" /> Ofertas Relâmpago
              </span>
              <span className="text-xs text-orange-100">Termina em:</span>
            </div>

            {/* Countdown Box */}
            <div className="flex items-center justify-center gap-2 my-2 bg-black/20 p-3 rounded-xl border border-white/10">
              <div className="text-center">
                <div className="bg-white text-red-600 text-lg sm:text-xl font-black px-2 py-1 rounded-md shadow">
                  {String(timeLeft.hours).padStart(2, '0')}
                </div>
                <span className="text-[10px] text-orange-100 uppercase font-semibold">Horas</span>
              </div>
              <span className="text-xl font-bold text-yellow-300">:</span>
              <div className="text-center">
                <div className="bg-white text-red-600 text-lg sm:text-xl font-black px-2 py-1 rounded-md shadow">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </div>
                <span className="text-[10px] text-orange-100 uppercase font-semibold">Min</span>
              </div>
              <span className="text-xl font-bold text-yellow-300">:</span>
              <div className="text-center">
                <div className="bg-white text-red-600 text-lg sm:text-xl font-black px-2 py-1 rounded-md shadow">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </div>
                <span className="text-[10px] text-orange-100 uppercase font-semibold">Seg</span>
              </div>
            </div>
            <p className="text-xs text-orange-100 text-center mt-2 font-medium">
              Descontos de até 70% atualizados a cada 12 horas. Aproveite!
            </p>
          </div>

          <div className="pt-3 border-t border-white/20 mt-3 flex items-center justify-between text-xs font-bold text-yellow-300">
            <span>Pagamento Instantâneo PIX</span>
            <span className="flex items-center gap-1 hover:underline cursor-pointer">
              Ver Todas <ChevronRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </div>

      {/* Trust Badges Ribbon */}
      <div className="bg-white rounded-xl p-3.5 shadow-sm border border-gray-200 grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
        <div className="flex items-center gap-2.5 text-gray-700">
          <div className="p-2 bg-orange-100 text-[#EE4D2D] rounded-lg">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-gray-900 leading-tight">Frete Grátis BR</p>
            <p className="text-[11px] text-gray-500">Com cupons sem mínimo</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 text-gray-700">
          <div className="p-2 bg-green-100 text-green-600 rounded-lg">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-gray-900 leading-tight">Garantia Shopee BR</p>
            <p className="text-[11px] text-gray-500">Seu dinheiro seguro</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 text-gray-700">
          <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-gray-900 leading-tight">Comissão de Afiliados</p>
            <p className="text-[11px] text-gray-500">10% a 15% por indicação</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 text-gray-700">
          <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
            <Ticket className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-gray-900 leading-tight">PIX com QR Code</p>
            <p className="text-[11px] text-gray-500">Aprovação em segundos</p>
          </div>
        </div>
      </div>
    </div>
  );
};
