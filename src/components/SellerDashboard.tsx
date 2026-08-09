import React, { useState, useEffect } from 'react';
import { 
  Store, 
  PlusCircle, 
  Package, 
  TrendingUp, 
  DollarSign, 
  Trash2, 
  Edit3, 
  Check, 
  Upload, 
  Image as ImageIcon,
  MessageCircle,
  Award,
  Wallet2,
  ArrowUpRight,
  Send,
  Zap,
  Info,
  Smartphone,
  X,
  Copy,
  Clock,
  Search,
  Eye,
  Globe,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Filter,
  Radio
} from 'lucide-react';
import { Product, UserProfile, Order } from '../types';
import { getPixFeeForAvailableBalance, PIX_FEE_TIERS, generatePixCode } from '../utils/pix';
import { LiveSellerFeed } from './LiveSellerFeed';

const androidGalleryPhotos = [
  {
    id: 'ap-1',
    url: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=600&q=80',
    nome: 'Relógio Inteligente Smartwatch D20 Bluetooth Monitor Cardíaco',
    categoria: 'Eletrônicos',
    preco: '59.90',
    precoOriginal: '129.90',
    descricao: 'Smartwatch D20 Bluetooth Monitor de Ritmo Cardíaco e Sono, ideal para esportes, academia, notificações de WhatsApp/Instagram e controle de música.',
    album: 'Câmera',
    date: 'Hoje'
  },
  {
    id: 'ap-2',
    url: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80',
    nome: 'Fone de Ouvido Sem Fio Bluetooth i12 TWS Estéreo',
    categoria: 'Celulares & Acessórios',
    preco: '29.90',
    precoOriginal: '69.90',
    descricao: 'Fone de Ouvido Sem Fio Bluetooth i12 TWS com estojo de carregamento inteligente, controle por toque lateral e som estéreo de alta fidelidade.',
    album: 'Downloads',
    date: 'Hoje'
  },
  {
    id: 'ap-3',
    url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
    nome: 'Mochila Masculina Antifurto Impermeável com Entrada USB',
    categoria: 'Moda Masculina',
    preco: '89.90',
    precoOriginal: '179.90',
    descricao: 'Mochila Antifurto com cadeado numérico, material impermeável resistente a rasgos, saída USB externa para powerbank e compartimento para notebook de até 15.6 polegadas.',
    album: 'Câmera',
    date: 'Ontem'
  },
  {
    id: 'ap-4',
    url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80',
    nome: 'Iluminador Ring Light LED Portátil de Mesa com Tripé',
    categoria: 'Beleza & Saúde',
    preco: '39.90',
    precoOriginal: '89.90',
    descricao: 'Ring Light de 10 polegadas com controle de tom de luz (Fria, Quente e Neutra), tripé de mesa flexível e suporte para smartphone.',
    album: 'WhatsApp',
    date: 'Ontem'
  },
  {
    id: 'ap-5',
    url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
    nome: 'Garrafa de Água Squeeze Motivacional 2 Litros com Canudo',
    categoria: 'Esporte & Lazer',
    preco: '19.90',
    precoOriginal: '45.00',
    descricao: 'Garrafa squeeze motivacional com marcações de horário de hidratação, frases inspiradoras, tampa de clique seguro e canudo flexível de silicone.',
    album: 'Downloads',
    date: 'Esta semana'
  },
  {
    id: 'ap-6',
    url: 'https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=600&q=80',
    nome: 'Luminária Projetor de Galáxia Astronauta LED Premium',
    categoria: 'Casa & Decoração',
    preco: '149.90',
    precoOriginal: '299.00',
    descricao: 'Projetor de nebulosas, galáxias e estrelas em formato de astronauta. Possui cabeça rotativa 360°, controle remoto completo e temporizador inteligente.',
    album: 'WhatsApp',
    date: 'Esta semana'
  },
  {
    id: 'ap-7',
    url: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80',
    nome: 'Batom Líquido Matte Hidratante Longa Duração 24h',
    categoria: 'Beleza & Saúde',
    preco: '14.90',
    precoOriginal: '29.90',
    descricao: 'Batom líquido de alta pigmentação com efeito matte aveludado de altíssima durabilidade. Não transfere e mantém os lábios hidratados o dia todo.',
    album: 'Downloads',
    date: 'Mais antigos'
  },
  {
    id: 'ap-8',
    url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    nome: 'Tênis Esportivo Air Sport Confortável Academia & Corrida',
    categoria: 'Moda Masculina',
    preco: '119.90',
    precoOriginal: '249.90',
    descricao: 'Tênis esportivo ultra leve com amortecimento em gel. Tecido respirável e palmilha anatômica inteligente, ideal para treinos e uso diário.',
    album: 'Câmera',
    date: 'Mais antigos'
  },
];

const albumsList = [
  { name: 'Todos', count: 8, cover: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=300&q=80' },
  { name: 'Câmera', count: 3, cover: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=300&q=80' },
  { name: 'Downloads', count: 3, cover: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=300&q=80' },
  { name: 'WhatsApp', count: 2, cover: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=300&q=80' },
];

interface SellerDashboardProps {
  products: Product[];
  user: UserProfile;
  onAddProduct: (newProd: Omit<Product, 'id' | 'vendasCount' | 'rating' | 'reviewsCount' | 'criadoEm'>) => void;
  onDeleteProduct: (id: string) => void;
  orders: Order[];
  onAddNewLiveProduct?: (prod: Product) => void;
  onSelectProduct?: (prod: Product) => void;
}

export const SellerDashboard: React.FC<SellerDashboardProps> = ({
  products,
  user,
  onAddProduct,
  onDeleteProduct,
  orders,
  onAddNewLiveProduct,
  onSelectProduct,
}) => {
  const [showForm, setShowForm] = useState(false);

  // Form State
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [precoOriginal, setPrecoOriginal] = useState('');
  const [categoria, setCategoria] = useState('Eletrônicos');
  const [img, setImg] = useState('');
  const [comissaoPercent, setComissaoPercent] = useState('10');
  const [vendedorEstado, setVendedorEstado] = useState('SP');
  const [vendedorWhatsapp, setVendedorWhatsapp] = useState('5511999998888');
  const [descricao, setDescricao] = useState('');
  const [estoque, setEstoque] = useState('50');
  const [freteGratis, setFreteGratis] = useState(true);
  const [indicado, setIndicado] = useState(true);
  const [successMsg, setSuccessMsg] = useState('');
  
  // Professional Inventory Search & Filtering States
  const [inventorySearch, setInventorySearch] = useState('');
  const [inventoryCategory, setInventoryCategory] = useState('Todas');
  const [previewLiveProduct, setPreviewLiveProduct] = useState<Product | null>(null);
  
  // Android Gallery States
  const [showAndroidGallery, setShowAndroidGallery] = useState(false);
  const [activeTab, setActiveTab] = useState<'photos' | 'albums'>('photos');
  const [selectedAlbum, setSelectedAlbum] = useState<string>('Todos');
  const [selectedAndroidPhotoId, setSelectedAndroidPhotoId] = useState<string | null>(null);
  const [autoFillOption, setAutoFillOption] = useState<boolean>(true);

  // Withdrawal States
  const [withdrawals, setWithdrawals] = useState<{
    id: string;
    valor: number;
    taxa?: number;
    chavePix: string;
    tipoChave: string;
    data: string;
    status: string;
  }[]>(() => {
    const stored = localStorage.getItem('shopee_br_seller_withdrawals_list_v1');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  // Withdrawal Pix Payment States
  const [showSaquePixModal, setShowSaquePixModal] = useState(false);
  const [saquePendenteData, setSaquePendenteData] = useState<{
    id: string;
    valor: number;
    taxa: number;
    chavePix: string;
    tipoChave: string;
    pixCode: string;
    timeLeft: number;
  } | null>(null);
  const [copiedSaquePix, setCopiedSaquePix] = useState(false);

  useEffect(() => {
    if (!showSaquePixModal || !saquePendenteData || saquePendenteData.timeLeft <= 0) return;
    const interval = setInterval(() => {
      setSaquePendenteData((prev) => {
        if (!prev) return null;
        if (prev.timeLeft <= 1) {
          clearInterval(interval);
          return { ...prev, timeLeft: 0 };
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [showSaquePixModal, saquePendenteData?.timeLeft]);

  const [saqueValor, setSaqueValor] = useState('');
  const [chavePixInput, setChavePixInput] = useState(user.chavePix || '');
  const [tipoChave, setTipoChave] = useState<'CPF' | 'Email' | 'Telefone' | 'Aleatoria'>(user.tipoChavePix || 'CPF');
  const [saqueSuccess, setSaqueSuccess] = useState('');
  const [saqueError, setSaqueError] = useState('');

  // Sync with active user's Pix settings
  useEffect(() => {
    setChavePixInput(user.chavePix || '');
    if (user.tipoChavePix) {
      setTipoChave(user.tipoChavePix);
    }
  }, [user]);

  // Sample preset images for fast testing
  const presetImages = [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=600&q=80'
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImg(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim() || !preco || !img) {
      alert('Por favor, preencha o nome do produto, preço e adicione uma foto.');
      return;
    }

    onAddProduct({
      nome,
      preco: parseFloat(preco),
      precoOriginal: precoOriginal ? parseFloat(precoOriginal) : parseFloat(preco) * 1.5,
      categoria,
      img,
      comissaoPercent: parseFloat(comissaoPercent) || 10,
      vendedorId: user.uid,
      vendedorNome: user.nome || 'Minha Loja Oficial',
      vendedorEstado,
      vendedorWhatsapp,
      descricao: descricao || 'Produto de alta qualidade entregue com nota fiscal e garantia pela Marketplace BR.',
      estoque: parseInt(estoque) || 20,
      freteGratis,
      indicado,
      vendedorRating: 4.9
    });

    setSuccessMsg('🔴 PRODUTO PUBLICADO E SALVO! O item está ativo e gravado no armazenamento permanente da loja (permanece disponível mesmo se o cliente sair sem querer do site).');
    setTimeout(() => {
      setSuccessMsg('');
      setShowForm(false);
    }, 2800);

    // Reset Form
    setNome('');
    setPreco('');
    setPrecoOriginal('');
    setImg('');
    setDescricao('');
  };

  const sellerProducts = products.filter((p) => p.vendedorId === user.uid || p.vendedorId === 'vend-101');
  
  // Calculate dynamic sales and billing from the actual non-cancelled orders made in the application
  let totalFaturamento = 0;
  let totalVendasEstoque = 0;

  orders.forEach(order => {
    if (order.status !== 'Cancelado') {
      order.itens.forEach(item => {
        const isSellerProduct = item.product.vendedorId === user.uid || item.product.vendedorId === 'vend-101';
        if (isSellerProduct) {
          totalFaturamento += item.product.preco * item.quantidade;
          totalVendasEstoque += item.quantidade;
        }
      });
    }
  });

  const totalSacado = withdrawals.reduce((acc, w) => acc + w.valor + (w.taxa || 0), 0);
  const saldoDisponivel = Math.max(0, totalFaturamento - totalSacado);

  const handleSaqueFaturamento = (e: React.FormEvent) => {
    e.preventDefault();
    setSaqueError('');
    setSaqueSuccess('');

    const val = parseFloat(saqueValor);
    if (isNaN(val) || val <= 0) {
      setSaqueError('Por favor, informe um valor de saque válido.');
      return;
    }

    const fee = getPixFeeForAvailableBalance(saldoDisponivel);
    const totalRequired = val + fee;

    if (totalRequired > saldoDisponivel) {
      setSaqueError(`Saldo insuficiente para cobrir o saque + taxa Pix progressiva de R$ ${fee.toFixed(2).replace('.', ',')} (Débito total: R$ ${totalRequired.toFixed(2).replace('.', ',')}). Seu saldo disponível é R$ ${saldoDisponivel.toFixed(2).replace('.', ',')}. O valor máximo que você pode sacar é R$ ${Math.max(0, saldoDisponivel - fee).toFixed(2).replace('.', ',')}.`);
      return;
    }
    if (!chavePixInput.trim()) {
      setSaqueError('Por favor, informe a Chave PIX de destino.');
      return;
    }

    const saqueId = `saq-sell-${Date.now()}`;
    const pCode = generatePixCode(
      'b53efc0a-192a-40e5-bfee-9cc72ffcacf2',
      'Marketplace BR Central',
      'Sao Paulo',
      fee,
      saqueId
    );

    setSaquePendenteData({
      id: saqueId,
      valor: val,
      taxa: fee,
      chavePix: chavePixInput.trim(),
      tipoChave: tipoChave,
      pixCode: pCode,
      timeLeft: 900 // 15 minutes
    });
    setShowSaquePixModal(true);
  };

  const handleConfirmarSaquePago = () => {
    if (!saquePendenteData) return;

    const newSaque = {
      id: saquePendenteData.id,
      valor: saquePendenteData.valor,
      taxa: saquePendenteData.taxa,
      chavePix: saquePendenteData.chavePix,
      tipoChave: saquePendenteData.tipoChave,
      data: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      status: 'Concluído'
    };

    const updatedWithdrawals = [newSaque, ...withdrawals];
    setWithdrawals(updatedWithdrawals);
    localStorage.setItem('shopee_br_seller_withdrawals_list_v1', JSON.stringify(updatedWithdrawals));

    setSaqueSuccess(`Saque de R$ ${saquePendenteData.valor.toFixed(2).replace('.', ',')} realizado com sucesso! Taxa Pix de R$ ${saquePendenteData.taxa.toFixed(2).replace('.', ',')} confirmada.`);
    setSaqueValor('');
    setShowSaquePixModal(false);
    setSaquePendenteData(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Professional Header Banner */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-orange-950 rounded-3xl p-6 sm:p-8 text-white shadow-2xl border border-gray-700/50 relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2 max-w-2xl relative z-10">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 backdrop-blur-md text-emerald-300 border border-emerald-400/40 px-3 py-1 rounded-full text-xs font-extrabold">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
              </span>
              <span>Sua Loja está AO VIVO na Marketplace BR</span>
            </div>

            <span className="inline-flex items-center gap-1 bg-yellow-400/20 text-yellow-300 border border-yellow-400/30 px-2.5 py-1 rounded-full text-xs font-bold">
              <Award className="w-3.5 h-3.5" />
              Vendedor Indicado 🏆
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2">
            <Store className="w-8 h-8 text-[#EE4D2D]" />
            {user.nome || 'Minha Loja Oficial'}
          </h2>
          <p className="text-xs text-gray-300 leading-relaxed font-medium">
            Painel Executivo de Vendedor. Publique novos produtos <b>ao vivo instantaneamente</b>, acompanhe o faturamento bruto em tempo real e realize saques imediatos via PIX.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto relative z-10">
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-[#EE4D2D] hover:bg-orange-600 text-white font-extrabold text-xs sm:text-sm py-3.5 px-6 rounded-2xl shadow-lg hover:shadow-orange-500/20 transition flex items-center justify-center gap-2 cursor-pointer border border-orange-400/30"
          >
            <PlusCircle className="w-5 h-5" />
            {showForm ? 'Fechar Formulário' : 'Publicar Produto Ao Vivo'}
          </button>
        </div>
      </div>

      {/* Seller Executive Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Catálogo Ao Vivo</p>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>
            <p className="text-2xl font-black text-gray-900 mt-1">{sellerProducts.length} <span className="text-xs font-normal text-gray-400">ativos</span></p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100">
            <Globe className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Faturamento Bruto</p>
            <p className="text-2xl font-black text-gray-900 mt-1">
              R$ {totalFaturamento.toFixed(2).replace('.', ',')}
            </p>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Total Sacado (PIX)</p>
            <p className="text-2xl font-black text-gray-600 mt-1">
              R$ {totalSacado.toFixed(2).replace('.', ',')}
            </p>
          </div>
          <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl border border-purple-100">
            <Wallet2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-[#EE4D2D] p-5 rounded-2xl text-white shadow-lg flex items-center justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-orange-100">Disponível p/ Saque PIX</p>
            <p className="text-2xl font-black text-white mt-1">
              R$ {saldoDisponivel.toFixed(2).replace('.', ',')}
            </p>
          </div>
          <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl">
            <Zap className="w-6 h-6 text-yellow-300 fill-current animate-bounce" />
          </div>
        </div>
      </div>

      {/* Live Feed of Other Sellers Publishing Products in Real-Time */}
      {onAddNewLiveProduct && onSelectProduct && (
        <LiveSellerFeed
          products={products}
          onAddNewLiveProduct={onAddNewLiveProduct}
          onSelectProduct={onSelectProduct}
        />
      )}

      {/* New Product Form */}
      {showForm && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EE4D2D]/30 shadow-2xl space-y-5 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 bg-orange-100 text-[#EE4D2D] rounded-2xl">
                <Radio className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="font-black text-lg text-gray-900 flex items-center gap-2">
                  Publicar Novo Produto AO VIVO na Loja
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full">Ativação Instantânea</span>
                </h3>
                <p className="text-xs text-gray-500">Ao clicar em publicar, seu produto ficará visível em tempo real para todos os clientes no marketplace.</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Nome do Produto *</label>
                <input
                  type="text"
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex: Fone Bluetooth TWS Esportivo..."
                  className="w-full bg-gray-50 border border-gray-300 p-2.5 rounded-xl text-xs font-medium outline-none focus:border-[#EE4D2D]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Categoria *</label>
                <select
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-300 p-2.5 rounded-xl text-xs font-medium outline-none focus:border-[#EE4D2D]"
                >
                  <option value="Eletrônicos">Eletrônicos</option>
                  <option value="Casa & Decoração">Casa & Decoração</option>
                  <option value="Moda Masculina">Moda Masculina</option>
                  <option value="Moda Feminina">Moda Feminina</option>
                  <option value="Beleza & Saúde">Beleza & Saúde</option>
                  <option value="Celulares & Acessórios">Celulares & Acessórios</option>
                  <option value="Games & Brinquedos">Games & Brinquedos</option>
                  <option value="Esporte & Lazer">Esporte & Lazer</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Preço de Venda (R$) *</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={preco}
                  onChange={(e) => setPreco(e.target.value)}
                  placeholder="Ex: 49.90"
                  className="w-full bg-gray-50 border border-gray-300 p-2.5 rounded-xl text-xs font-medium outline-none focus:border-[#EE4D2D]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Preço Original (R$ DE:)</label>
                <input
                  type="number"
                  step="0.01"
                  value={precoOriginal}
                  onChange={(e) => setPrecoOriginal(e.target.value)}
                  placeholder="Ex: 89.90 (Para mostrar desconto)"
                  className="w-full bg-gray-50 border border-gray-300 p-2.5 rounded-xl text-xs font-medium outline-none focus:border-[#EE4D2D]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Comissão para Afiliados (%)</label>
                <input
                  type="number"
                  value={comissaoPercent}
                  onChange={(e) => setComissaoPercent(e.target.value)}
                  placeholder="Ex: 10"
                  className="w-full bg-gray-50 border border-gray-300 p-2.5 rounded-xl text-xs font-medium outline-none focus:border-[#EE4D2D]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">Estoque Inicial (Unidades)</label>
                <input
                  type="number"
                  value={estoque}
                  onChange={(e) => setEstoque(e.target.value)}
                  placeholder="Ex: 100"
                  className="w-full bg-gray-50 border border-gray-300 p-2.5 rounded-xl text-xs font-medium outline-none focus:border-[#EE4D2D]"
                />
              </div>
            </div>

            {/* Photo Selection / Upload */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-700 block">Foto do Produto *</label>
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                <input
                  type="url"
                  value={img}
                  onChange={(e) => setImg(e.target.value)}
                  placeholder="Cole a URL da foto (https://...)"
                  className="flex-1 bg-gray-50 border border-gray-300 p-2.5 rounded-xl text-xs font-medium outline-none focus:border-[#EE4D2D]"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAndroidGallery(true)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition flex items-center gap-1.5 whitespace-nowrap justify-center flex-1 sm:flex-none cursor-pointer"
                  >
                    <Smartphone className="w-4 h-4" /> Galeria Android 📱
                  </button>
                  <label className="bg-gray-800 hover:bg-black text-white text-xs font-bold py-2.5 px-4 rounded-xl cursor-pointer transition flex items-center gap-1.5 whitespace-nowrap justify-center flex-1 sm:flex-none">
                    <Upload className="w-4 h-4" /> Upload Real
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                  </label>
                </div>
              </div>

              {/* Sample Preset Photos */}
              <div className="flex items-center gap-2 pt-1">
                <span className="text-[11px] text-gray-500 font-semibold">Fotos de Amostra:</span>
                {presetImages.map((pUrl, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setImg(pUrl)}
                    className="w-10 h-10 rounded-lg overflow-hidden border border-gray-300 hover:border-[#EE4D2D] transition"
                  >
                    <img src={pUrl} alt="Sample" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Description */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Descrição Detalhada</label>
              <textarea
                rows={3}
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                placeholder="Descreva as especificações, benefícios e garantia do produto..."
                className="w-full bg-gray-50 border border-gray-300 p-2.5 rounded-xl text-xs font-medium outline-none focus:border-[#EE4D2D]"
              />
            </div>

            {successMsg && <p className="text-xs text-green-600 font-bold">{successMsg}</p>}

            <button
              type="submit"
              className="w-full bg-[#EE4D2D] hover:bg-orange-600 text-white font-bold text-sm py-3.5 rounded-2xl shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check className="w-5 h-5" /> Publicar Produto na Marketplace BR
            </button>
          </form>
        </div>
      )}

      {/* Dual Column: Withdrawal Form & Inventory List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Solicitar Saque */}
        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4 flex flex-col h-fit">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
            <div className="p-2 bg-orange-100 text-[#EE4D2D] rounded-xl">
              <Wallet2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-gray-900">Sacar Faturamento Bruto (PIX)</h3>
              <p className="text-xs text-gray-500">Pagamento instantâneo via PIX para sua conta</p>
            </div>
          </div>

          {/* Dynamic Pix Fee Explanation Card */}
          <div className="bg-orange-50 border border-orange-100 p-3 rounded-2xl space-y-2 animate-fade-in">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-[#EE4D2D] shrink-0 mt-0.5" />
              <div className="text-xs text-gray-700">
                <p className="font-bold text-gray-900">Taxa Pix Progressiva</p>
                <p className="mt-0.5">A taxa é calculada com base no seu saldo disponível para saque. Quanto maior o saldo acumulado, maior o valor da taxa devido ao custeio de transferência.</p>
              </div>
            </div>
            
            <div className="pt-2 border-t border-orange-200/50 space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-bold text-gray-500 uppercase">
                <span>Faixa de Saldo</span>
                <span>Taxa Cobrada</span>
              </div>
              {PIX_FEE_TIERS.map((tier, idx) => {
                const isCurrent = saldoDisponivel >= tier.minBalance && saldoDisponivel <= tier.maxBalance;
                return (
                  <div 
                    key={idx} 
                    className={`flex justify-between items-center text-[11px] px-2 py-1 rounded-lg ${isCurrent ? 'bg-orange-200/50 text-[#EE4D2D] font-black' : 'text-gray-600'}`}
                  >
                    <span>{tier.description}</span>
                    <span>R$ {tier.fee.toFixed(2).replace('.', ',')}{isCurrent && ' (Atual)'}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSaqueFaturamento} className="space-y-3">
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Tipo de Chave PIX</label>
              <select
                value={tipoChave}
                onChange={(e) => setTipoChave(e.target.value as any)}
                className="w-full bg-gray-50 border border-gray-300 p-2.5 rounded-xl text-xs font-medium outline-none focus:border-[#EE4D2D] cursor-pointer"
              >
                <option value="CPF">CPF</option>
                <option value="Email">E-mail</option>
                <option value="Telefone">Telefone</option>
                <option value="Aleatoria">Chave Aleatória</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Chave PIX de Destino</label>
              <input
                type="text"
                value={chavePixInput}
                onChange={(e) => setChavePixInput(e.target.value)}
                placeholder="Insira sua chave PIX..."
                className="w-full bg-gray-50 border border-gray-300 p-2.5 rounded-xl text-xs font-medium outline-none focus:border-[#EE4D2D]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Valor do Saque (R$)</label>
              <input
                type="number"
                step="0.01"
                value={saqueValor}
                onChange={(e) => setSaqueValor(e.target.value)}
                placeholder={`Disponível: R$ ${saldoDisponivel.toFixed(2)}`}
                className="w-full bg-gray-50 border border-gray-300 p-2.5 rounded-xl text-xs font-medium outline-none focus:border-[#EE4D2D]"
              />
              {parseFloat(saqueValor) > 0 && (
                <div className="mt-2 p-2.5 bg-gray-50 rounded-xl border border-gray-200 space-y-1 text-[11px] animate-fade-in">
                  <div className="flex justify-between text-gray-600">
                    <span>Valor solicitado:</span>
                    <span className="font-bold text-gray-800">R$ {parseFloat(saqueValor).toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Taxa Pix aplicável:</span>
                    <span className="font-bold text-[#EE4D2D]">R$ {getPixFeeForAvailableBalance(saldoDisponivel).toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 pt-1 text-gray-900 font-black">
                    <span>Total a debitar do saldo:</span>
                    <span>R$ {(parseFloat(saqueValor) + getPixFeeForAvailableBalance(saldoDisponivel)).toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>
              )}
            </div>

            {saqueError && <p className="text-xs text-red-600 font-semibold">{saqueError}</p>}
            {saqueSuccess && <p className="text-xs text-emerald-600 font-semibold">{saqueSuccess}</p>}

            <button
              type="submit"
              disabled={saldoDisponivel <= 0}
              className="w-full bg-[#EE4D2D] hover:bg-orange-600 disabled:bg-gray-200 text-white font-bold text-xs py-3.5 rounded-xl shadow transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" /> Sacar Faturamento Bruto via PIX 💸
            </button>
          </form>

          {/* Histórico de Saques do Faturamento */}
          <div className="pt-3 border-t border-gray-100 space-y-2">
            <h4 className="text-xs font-bold text-gray-800">Histórico de Saques do Faturamento</h4>
            {withdrawals.length > 0 ? (
              <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                {withdrawals.map((saq) => (
                  <div key={saq.id} className="flex justify-between items-center text-xs p-2.5 bg-gray-50 rounded-xl border border-gray-100">
                    <div>
                      <span className="font-bold text-gray-800">R$ {saq.valor.toFixed(2).replace('.', ',')}</span>
                      {saq.taxa !== undefined ? (
                        <span className="text-red-500 font-bold block text-[10px]">Taxa Pix: R$ {saq.taxa.toFixed(2).replace('.', ',')}</span>
                      ) : (
                        <span className="text-gray-400 block text-[10px]">Sem taxas</span>
                      )}
                      <span className="text-gray-400 block text-[10px]">{saq.data}</span>
                    </div>
                    <span className="bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded text-[10px]">
                      {saq.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[11px] text-gray-400 italic">Nenhum saque realizado ainda.</p>
            )}
          </div>
        </div>

        {/* Right Column: Products Inventory List */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4 h-fit">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-base text-gray-900">Gerenciar Produtos & Estoque</h3>
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  Ao Vivo
                </span>
                <span className="bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-0.5 rounded-full text-[11px] font-bold">
                  💾 Salvo Automático no Site
                </span>
              </div>
              <p className="text-xs text-gray-500">Todos os produtos listados abaixo estão publicados, ativos e gravados no armazenamento do site (não somem ao sair e voltar).</p>
            </div>

            <div className="flex items-center gap-2">
              <span className="bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1.5 rounded-xl border border-gray-200">
                {sellerProducts.length} Produtos
              </span>
            </div>
          </div>

          {/* Search & Category Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={inventorySearch}
                onChange={(e) => setInventorySearch(e.target.value)}
                placeholder="Buscar por nome do produto..."
                className="w-full bg-gray-50 border border-gray-200 pl-9 pr-3 py-2 rounded-xl text-xs font-medium outline-none focus:border-[#EE4D2D] focus:bg-white transition"
              />
            </div>

            <select
              value={inventoryCategory}
              onChange={(e) => setInventoryCategory(e.target.value)}
              className="bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-xs font-bold text-gray-700 outline-none focus:border-[#EE4D2D] transition cursor-pointer"
            >
              <option value="Todas">Todas as Categorias</option>
              <option value="Eletrônicos">Eletrônicos</option>
              <option value="Celulares & Acessórios">Celulares & Acessórios</option>
              <option value="Moda Masculina">Moda Masculina</option>
              <option value="Moda Feminina">Moda Feminina</option>
              <option value="Beleza & Saúde">Beleza & Saúde</option>
              <option value="Esporte & Lazer">Esporte & Lazer</option>
              <option value="Casa & Decoração">Casa & Decoração</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-500 uppercase font-bold border-b border-gray-200">
                <tr>
                  <th className="p-3">Produto</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Categoria</th>
                  <th className="p-3">Preço</th>
                  <th className="p-3">Comissão</th>
                  <th className="p-3">Estoque</th>
                  <th className="p-3">Vendas</th>
                  <th className="p-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {sellerProducts
                  .filter((prod) => {
                    const matchesSearch = prod.nome.toLowerCase().includes(inventorySearch.toLowerCase()) || prod.categoria.toLowerCase().includes(inventorySearch.toLowerCase());
                    const matchesCat = inventoryCategory === 'Todas' || prod.categoria === inventoryCategory;
                    return matchesSearch && matchesCat;
                  })
                  .map((prod) => (
                    <tr key={prod.id} className="hover:bg-gray-50/80 transition text-xs">
                      <td className="p-3 font-semibold text-gray-900 flex items-center gap-2">
                        <img src={prod.img} alt={prod.nome} className="w-10 h-10 object-cover rounded-lg border border-gray-200 shadow-sm shrink-0" />
                        <div className="truncate max-w-[140px] sm:max-w-[180px]">
                          <span className="block font-bold text-gray-900 truncate">{prod.nome}</span>
                          <span className="text-[10px] text-gray-400 font-normal">ID: {prod.id}</span>
                        </div>
                      </td>
                      <td className="p-3">
                        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full text-[10px] font-extrabold whitespace-nowrap">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                          </span>
                          Ao Vivo
                        </span>
                      </td>
                      <td className="p-3 text-gray-600 font-medium">{prod.categoria}</td>
                      <td className="p-3 font-extrabold text-[#EE4D2D]">R$ {prod.preco.toFixed(2).replace('.', ',')}</td>
                      <td className="p-3 text-emerald-600 font-extrabold">{prod.comissaoPercent}%</td>
                      <td className="p-3 text-gray-800 font-semibold">{prod.estoque} un.</td>
                      <td className="p-3 text-gray-800 font-semibold">
                        {(() => {
                          let count = 0;
                          orders.forEach(o => {
                            if (o.status !== 'Cancelado') {
                              o.itens.forEach(i => {
                                if (i.product.id === prod.id) {
                                  count += i.quantidade;
                                }
                              });
                            }
                          });
                          return count;
                        })()}
                      </td>
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setPreviewLiveProduct(prod)}
                            className="bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-bold px-2.5 py-1.5 rounded-xl transition inline-flex items-center gap-1 text-[11px] cursor-pointer"
                            title="Visualizar produto em tempo real na loja"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Ver Ao Vivo</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm(`Deseja tirar o produto "${prod.nome}" da sua loja?`)) {
                                onDeleteProduct(prod.id);
                              }
                            }}
                            className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 font-bold px-2.5 py-1.5 rounded-xl transition inline-flex items-center gap-1 text-[11px] cursor-pointer"
                            title="Tirar este produto do catálogo da loja"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Tirar</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Android Gallery Modal */}
      {showAndroidGallery && (
        <div className="fixed inset-0 bg-black/70 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#F4F5F7] rounded-[32px] overflow-hidden shadow-2xl border border-gray-200 flex flex-col max-h-[85vh] animate-fadeIn">
            
            {/* Top Bar simulating Android system look */}
            <div className="px-6 pt-5 pb-3 bg-white border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm leading-tight">Galeria do Android 📱</h4>
                  <p className="text-[11px] text-gray-400">Android Photo Picker v14.0</p>
                </div>
              </div>
              <button 
                type="button"
                onClick={() => {
                  setShowAndroidGallery(false);
                  setSelectedAndroidPhotoId(null);
                }}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Simulated Android System Status / Search bar */}
            <div className="px-5 py-3 bg-gray-50/50 border-b border-gray-200 flex gap-2 items-center justify-between overflow-x-auto scrollbar-none">
              <div className="flex gap-1.5 shrink-0">
                {albumsList.map((album) => {
                  const isSel = selectedAlbum === album.name;
                  return (
                    <button
                      key={album.name}
                      type="button"
                      onClick={() => {
                        setSelectedAlbum(album.name);
                        setActiveTab('photos');
                      }}
                      className={`text-[11px] font-bold px-3 py-1.5 rounded-full transition cursor-pointer whitespace-nowrap ${
                        isSel && activeTab === 'photos'
                          ? 'bg-emerald-600 text-white shadow-sm' 
                          : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {album.name} ({album.count})
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setActiveTab(activeTab === 'albums' ? 'photos' : 'albums')}
                className={`text-[11px] font-extrabold text-emerald-600 px-2 py-1 rounded-lg hover:bg-emerald-50 transition cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === 'albums' ? 'bg-emerald-50' : ''
                }`}
              >
                {activeTab === 'albums' ? 'Ver Fotos' : 'Ver Álbuns'}
              </button>
            </div>

            {/* Gallery Grid/Albums Area */}
            <div className="flex-1 overflow-y-auto p-4 min-h-[250px]">
              {activeTab === 'albums' ? (
                /* Albums Grid View */
                <div className="grid grid-cols-2 gap-3">
                  {albumsList.map((alb) => (
                    <button
                      key={alb.name}
                      type="button"
                      onClick={() => {
                        setSelectedAlbum(alb.name);
                        setActiveTab('photos');
                      }}
                      className="group bg-white rounded-2xl p-2.5 border border-gray-200 hover:border-emerald-500 transition text-left cursor-pointer flex flex-col gap-2"
                    >
                      <div className="w-full aspect-square rounded-xl overflow-hidden bg-gray-100 relative">
                        <img src={alb.cover} alt={alb.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                        <span className="absolute bottom-1.5 right-1.5 bg-black/60 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                          {alb.count} itens
                        </span>
                      </div>
                      <div>
                        <p className="font-bold text-gray-800 text-xs truncate">{alb.name}</p>
                        <p className="text-[10px] text-gray-400">Pasta do Android</p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                /* Photos Grid View */
                <div className="space-y-4">
                  {/* Grouped by relative times */}
                  {['Hoje', 'Ontem', 'Esta semana', 'Mais antigos'].map((group) => {
                    const photosInGroup = androidGalleryPhotos.filter(
                      p => p.date === group && (selectedAlbum === 'Todos' || p.album === selectedAlbum)
                    );
                    
                    if (photosInGroup.length === 0) return null;

                    return (
                      <div key={group} className="space-y-1.5">
                        <h5 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider px-1">{group}</h5>
                        <div className="grid grid-cols-3 gap-2">
                          {photosInGroup.map((photo) => {
                            const isSelected = selectedAndroidPhotoId === photo.id;
                            return (
                              <button
                                key={photo.id}
                                type="button"
                                onClick={() => setSelectedAndroidPhotoId(photo.id)}
                                className={`relative aspect-square rounded-xl overflow-hidden border-2 transition text-left cursor-pointer group ${
                                  isSelected 
                                    ? 'border-emerald-500 ring-2 ring-emerald-100' 
                                    : 'border-transparent hover:border-gray-300'
                                }`}
                              >
                                <img src={photo.url} alt={photo.nome} className="w-full h-full object-cover animate-fadeIn" />
                                {isSelected && (
                                  <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center">
                                    <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md">
                                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                                    </div>
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Selected Photo Info & Autofill selection */}
            {selectedAndroidPhotoId && (
              <div className="bg-white p-4 border-t border-gray-200 space-y-3">
                {(() => {
                  const selPhoto = androidGalleryPhotos.find(p => p.id === selectedAndroidPhotoId);
                  if (!selPhoto) return null;
                  return (
                    <>
                      <div className="flex gap-3 bg-gray-50 p-2.5 rounded-2xl border border-gray-100">
                        <img src={selPhoto.url} alt="Selected preview" className="w-12 h-12 object-cover rounded-xl" />
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-gray-800 text-xs truncate">{selPhoto.nome}</p>
                          <p className="text-[10px] text-[#EE4D2D] font-extrabold">R$ {selPhoto.preco.replace('.', ',')}</p>
                          <p className="text-[9px] text-gray-400 truncate">Álbum: Android/Media/{selPhoto.album}</p>
                        </div>
                      </div>

                      {/* Intelligent Auto-Fill Option */}
                      <label className="flex items-center gap-2.5 bg-emerald-50/50 p-2.5 rounded-2xl border border-emerald-100/50 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={autoFillOption}
                          onChange={(e) => setAutoFillOption(e.target.checked)}
                          className="w-4 h-4 accent-emerald-600 rounded"
                        />
                        <div className="text-left">
                          <p className="text-xs font-bold text-gray-800">Autopreencher com Inteligência Artificial 🚀</p>
                          <p className="text-[10px] text-gray-500 leading-tight">Preenche automaticamente Nome, Preço, Descrição e Categoria do produto.</p>
                        </div>
                      </label>

                      {/* Action buttons inside picker */}
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedAndroidPhotoId(null);
                          }}
                          className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs py-3 rounded-xl transition cursor-pointer"
                        >
                          Limpar Seleção
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setImg(selPhoto.url);
                            if (autoFillOption) {
                              setNome(selPhoto.nome);
                              setPreco(selPhoto.preco);
                              setPrecoOriginal(selPhoto.precoOriginal);
                              setCategoria(selPhoto.categoria);
                              setDescricao(selPhoto.descricao);
                            }
                            setShowAndroidGallery(false);
                            setSelectedAndroidPhotoId(null);
                          }}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 rounded-xl shadow-md transition cursor-pointer"
                        >
                          Confirmar Escolha
                        </button>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}

            {/* Footer containing fallback to local files selection */}
            {!selectedAndroidPhotoId && (
              <div className="bg-white p-4 border-t border-gray-100 flex justify-between items-center text-xs">
                <span className="text-gray-400">Quer usar outro arquivo?</span>
                <label className="text-emerald-600 font-extrabold hover:text-emerald-700 cursor-pointer flex items-center gap-1">
                  <Upload className="w-3.5 h-3.5" /> Outro do Celular
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      handleFileUpload(e);
                      setShowAndroidGallery(false);
                    }}
                    className="hidden"
                  />
                </label>
              </div>
            )}

          </div>
        </div>
      )}

      {showSaquePixModal && saquePendenteData && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 overflow-y-auto animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-gray-100 overflow-hidden my-auto">
            {/* Header */}
            <div className="bg-[#EE4D2D] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-6 h-6 fill-current text-yellow-300 animate-pulse" />
                <div>
                  <h3 className="font-bold text-base leading-tight">Taxa de Liberação do Pix</h3>
                  <p className="text-xs text-orange-100">Garantia Marketplace BR • Liberação Imediata</p>
                </div>
              </div>
              <button 
                onClick={() => {
                  setShowSaquePixModal(false);
                  setSaquePendenteData(null);
                }} 
                className="p-1 hover:bg-orange-600 rounded-full transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Info alert */}
              <div className="bg-orange-50 border border-orange-200 p-3.5 rounded-2xl text-xs text-orange-950 font-medium space-y-1">
                <p className="font-bold text-[#EE4D2D] flex items-center gap-1.5">
                  <Info className="w-4 h-4" /> Ação Requerida para Concluir o Saque!
                </p>
                <p className="leading-relaxed">
                  Para transferir o faturamento bruto de <strong className="text-gray-900 font-extrabold">R$ {saquePendenteData.valor.toFixed(2).replace('.', ',')}</strong> para a sua conta, o sistema exige o pagamento prévio da taxa regulatória Pix de <strong className="text-gray-900 font-extrabold">R$ {saquePendenteData.taxa.toFixed(2).replace('.', ',')}</strong>.
                </p>
              </div>

              {/* Countdown */}
              <div className="flex items-center justify-between text-xs text-gray-500 font-medium">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-gray-400" /> O PIX expira em:
                </span>
                <span className="font-mono text-sm font-black bg-gray-100 px-2.5 py-0.5 rounded border border-gray-200 text-gray-800">
                  {String(Math.floor(saquePendenteData.timeLeft / 60)).padStart(2, '0')}:
                  {String(saquePendenteData.timeLeft % 60).padStart(2, '0')}
                </span>
              </div>

              {/* QR Code and Instructions */}
              <div className="bg-gray-50 border-2 border-dashed border-gray-200 p-4 rounded-3xl text-center space-y-3">
                <div className="w-40 h-40 mx-auto bg-white p-2 rounded-2xl border border-gray-200 flex items-center justify-center">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(saquePendenteData.pixCode)}`} 
                    alt="QR Code Pix" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                
                <p className="text-[11px] text-gray-500 leading-tight">
                  Escaneie o QR Code acima no aplicativo do seu banco ou copie e cole a linha digitável abaixo.
                </p>

                {/* Copia e Cola Input */}
                <div className="relative">
                  <input
                    type="text"
                    readOnly
                    value={saquePendenteData.pixCode}
                    className="w-full bg-white text-gray-700 text-[10px] font-mono p-3 pr-20 rounded-xl border border-gray-200 outline-none select-all"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(saquePendenteData.pixCode);
                      setCopiedSaquePix(true);
                      setTimeout(() => setCopiedSaquePix(false), 2000);
                    }}
                    className={`absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                      copiedSaquePix
                        ? 'bg-green-600 text-white'
                        : 'bg-[#EE4D2D] hover:bg-orange-600 text-white'
                    }`}
                  >
                    {copiedSaquePix ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copiado!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copiar
                      </>
                    )}
                  </button>
                </div>

                {/* Pix Payment Link (O Link do pagamento do Pix) */}
                <div className="pt-2 border-t border-gray-200/50">
                  <p className="text-[10px] font-semibold text-gray-400 mb-1.5 uppercase">Link de Pagamento Oficial</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      readOnly
                      value={`https://marketplace-checkout.com/pay/pix?id=${saquePendenteData.id}&val=${saquePendenteData.taxa}`}
                      className="flex-1 bg-white text-gray-500 text-[10px] p-2 rounded-lg border border-gray-200 outline-none select-all"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(`https://marketplace-checkout.com/pay/pix?id=${saquePendenteData.id}&val=${saquePendenteData.taxa}`);
                        alert('Link de pagamento Pix copiado com sucesso!');
                      }}
                      className="bg-gray-800 hover:bg-black text-white text-[10px] font-bold px-3 rounded-lg flex items-center gap-1 whitespace-nowrap cursor-pointer"
                    >
                      <Copy className="w-3 h-3" /> Copiar Link
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Live Product Preview Modal */}
      {previewLiveProduct && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <div>
                  <h3 className="font-extrabold text-sm text-white">Visualização AO VIVO na Loja</h3>
                  <p className="text-[10px] text-gray-300">Produto ativo e disponível no marketplace público</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPreviewLiveProduct(null)}
                className="p-1 hover:bg-gray-700 rounded-full transition cursor-pointer text-gray-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex gap-4 items-start">
                <img
                  src={previewLiveProduct.img}
                  alt={previewLiveProduct.nome}
                  className="w-28 h-28 object-cover rounded-2xl border border-gray-200 shadow-sm shrink-0"
                />
                <div className="space-y-1.5 flex-1">
                  <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 border border-emerald-300 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold">
                    <Radio className="w-3 h-3 animate-pulse text-emerald-600" /> Transmitindo Ao Vivo
                  </span>
                  <h4 className="font-bold text-gray-900 text-sm leading-tight">{previewLiveProduct.nome}</h4>
                  <p className="text-xs text-gray-500">{previewLiveProduct.categoria}</p>
                  <p className="text-lg font-black text-[#EE4D2D]">
                    R$ {previewLiveProduct.preco.toFixed(2).replace('.', ',')}
                    <span className="text-xs text-gray-400 font-normal line-through ml-2">
                      R$ {previewLiveProduct.precoOriginal.toFixed(2).replace('.', ',')}
                    </span>
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-100 space-y-2 text-xs">
                <div className="flex justify-between items-center text-gray-600">
                  <span>Estoque Disponível:</span>
                  <span className="font-bold text-gray-900">{previewLiveProduct.estoque} unidades</span>
                </div>
                <div className="flex justify-between items-center text-gray-600">
                  <span>Comissão para Afiliados:</span>
                  <span className="font-bold text-emerald-600">{previewLiveProduct.comissaoPercent}%</span>
                </div>
                <div className="flex justify-between items-center text-gray-600">
                  <span>Loja Vendedora:</span>
                  <span className="font-bold text-gray-900">{previewLiveProduct.vendedorNome}</span>
                </div>
                <div className="flex justify-between items-center text-gray-600">
                  <span>Localização de Envio:</span>
                  <span className="font-bold text-gray-900">{previewLiveProduct.vendedorEstado}</span>
                </div>
              </div>

              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-900 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Este produto está publicado e pode ser comprado imediatamente por qualquer usuário.</span>
              </div>

              <button
                type="button"
                onClick={() => setPreviewLiveProduct(null)}
                className="w-full bg-gray-900 hover:bg-black text-white font-bold text-xs py-3 rounded-2xl transition cursor-pointer"
              >
                Fechar Visualização
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
