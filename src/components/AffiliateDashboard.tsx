import React, { useState, useEffect } from 'react';
import { 
  Award, 
  DollarSign, 
  Share2, 
  TrendingUp, 
  Users, 
  Copy, 
  Check, 
  ArrowUpRight, 
  Clock, 
  Send,
  Zap,
  Sparkles,
  HelpCircle,
  X,
  QrCode,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Info,
  Download,
  Building2,
  ShoppingBag
} from 'lucide-react';
import { AffiliateStats, Product, UserProfile } from '../types';
import { getPixFeeForAvailableBalance, PIX_FEE_TIERS, generatePixCode } from '../utils/pix';
import { dedupeProducts } from '../utils/storage';

interface AffiliateDashboardProps {
  stats: AffiliateStats;
  products: Product[];
  user: UserProfile;
  onRequestPayout: (valor: number, chavePix: string) => void;
  onSimulateCustomerPurchase?: (product?: Product) => void;
  telegramUrl?: string;
  onUpdateTelegramUrl?: (url: string) => void;
  shopeeStorefrontUrl?: string;
  onUpdateShopeeStorefrontUrl?: (url: string) => void;
}

export const AffiliateDashboard: React.FC<AffiliateDashboardProps> = ({
  stats,
  products,
  user,
  onRequestPayout,
  onSimulateCustomerPurchase,
  telegramUrl = 'https://t.me/shoopeahadinhos26',
  onUpdateTelegramUrl,
  shopeeStorefrontUrl = 'https://collshp.com/shoopee2b31?view=storefront',
  onUpdateShopeeStorefrontUrl,
}) => {
  const [copiedProdId, setCopiedProdId] = useState<string | null>(null);
  const [saqueValor, setSaqueValor] = useState('');
  const [chavePixInput, setChavePixInput] = useState(user.chavePix || '');
  const [tipoChave, setTipoChave] = useState<'CPF' | 'Email' | 'Telefone' | 'Aleatoria'>(user.tipoChavePix || 'CPF');
  const [payoutSuccess, setPayoutSuccess] = useState('');
  const [payoutError, setPayoutError] = useState('');

  // Shopee Affiliate PIX Payout Modal States
  const [showShopeePixModal, setShowShopeePixModal] = useState(false);
  const [shopeePixData, setShopeePixData] = useState<{
    id: string;
    valor: number;
    taxa: number;
    chavePix: string;
    tipoChave: string;
    pixCode: string;
    txid: string;
    timeLeft: number;
    status: 'Aguardando Pagamento' | 'Confirmado';
    paidAt?: string;
  } | null>(null);
  const [copiedPixCode, setCopiedPixCode] = useState(false);
  const [copiedPixLink, setCopiedPixLink] = useState(false);

  // Telegram Group State for Affiliate
  const [editingTelegramUrl, setEditingTelegramUrl] = useState(telegramUrl);
  const [isSavingTelegram, setIsSavingTelegram] = useState(false);
  const [telegramCopied, setTelegramCopied] = useState(false);

  // Shopee Storefront Partnership State
  const [editingStorefrontUrl, setEditingStorefrontUrl] = useState(shopeeStorefrontUrl);
  const [isSavingStorefront, setIsSavingStorefront] = useState(false);
  const [storefrontCopied, setStorefrontCopied] = useState(false);

  useEffect(() => {
    setEditingTelegramUrl(telegramUrl);
  }, [telegramUrl]);

  useEffect(() => {
    setEditingStorefrontUrl(shopeeStorefrontUrl);
  }, [shopeeStorefrontUrl]);

  // Countdown timer for Shopee Pix modal
  useEffect(() => {
    if (!showShopeePixModal || !shopeePixData || shopeePixData.timeLeft <= 0 || shopeePixData.status === 'Confirmado') return;

    const timer = setInterval(() => {
      setShopeePixData((prev) => {
        if (!prev) return null;
        if (prev.timeLeft <= 1) {
          clearInterval(timer);
          return { ...prev, timeLeft: 0 };
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [showShopeePixModal, shopeePixData?.timeLeft, shopeePixData?.status]);

  const handleCopyLink = (prodId: string) => {
    const affUrl = `${window.location.origin}/?prod=${prodId}&afiliado=${user.uid}`;
    navigator.clipboard.writeText(affUrl);
    setCopiedProdId(prodId);
    setTimeout(() => setCopiedProdId(null), 2500);
  };

  const handleSaqueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPayoutError('');
    setPayoutSuccess('');

    const val = parseFloat(saqueValor);
    if (isNaN(val) || val <= 0) {
      setPayoutError('Insira um valor válido para o saque.');
      return;
    }

    const currentFee = getPixFeeForAvailableBalance(stats.saldoDisponivel);
    const totalRequired = val + currentFee;

    if (totalRequired > stats.saldoDisponivel) {
      setPayoutError(
        `Saldo insuficiente para cobrir o valor do saque + taxa Pix progressiva de R$ ${currentFee.toFixed(2).replace('.', ',')} (Débito total: R$ ${totalRequired.toFixed(2).replace('.', ',')}). Seu saldo disponível é R$ ${stats.saldoDisponivel.toFixed(2).replace('.', ',')}. O valor máximo que você pode sacar agora é R$ ${Math.max(0, stats.saldoDisponivel - currentFee).toFixed(2).replace('.', ',')}.`
      );
      return;
    }
    if (!chavePixInput.trim()) {
      setPayoutError('Informe sua Chave PIX.');
      return;
    }

    // Generate unique Pix payment data for Shopee Affiliate Payout
    const txid = `SHPAFF${Math.floor(Math.random() * 899999 + 100000)}`;
    const generatedCode = generatePixCode(chavePixInput, 'SHOPEE AFILIADOS BR', 'SAO PAULO', currentFee, txid);

    setShopeePixData({
      id: `saq-aff-${Date.now()}`,
      valor: val,
      taxa: currentFee,
      chavePix: chavePixInput,
      tipoChave,
      pixCode: generatedCode,
      txid,
      timeLeft: 900, // 15 minutos
      status: 'Aguardando Pagamento'
    });

    setShowShopeePixModal(true);
  };

  const handleConfirmarPagamentoPix = () => {
    if (!shopeePixData) return;

    // Trigger payout balance deduction and history update in main state
    onRequestPayout(shopeePixData.valor, shopeePixData.chavePix);

    setShopeePixData((prev) => prev ? ({
      ...prev,
      status: 'Confirmado',
      paidAt: new Date().toLocaleString('pt-BR')
    }) : null);

    setPayoutSuccess(`Pagamento Pix confirmado! Comissão de R$ ${shopeePixData.valor.toFixed(2).replace('.', ',')} liberada e enviada com sucesso para a chave PIX.`);
    setSaqueValor('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-emerald-500/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="inline-flex items-center gap-1.5 bg-yellow-400 text-emerald-950 font-black text-xs px-3 py-1 rounded-full uppercase tracking-wider">
            <Award className="w-4 h-4" /> Programa Oficial de Afiliados
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Ganhe de 10% a 15% por cada Venda Indicada
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
            Compartilhe produtos da Marketplace BR nas suas redes sociais, WhatsApp e blogs. Quando alguém comprar pelo seu link, a comissão cai direto na sua conta PIX.
          </p>
        </div>

        {/* Quick Balance Pill */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl w-full md:w-auto min-w-[240px] text-center space-y-1">
          <span className="text-xs text-emerald-200 font-semibold uppercase tracking-wider">Saldo Total Disponível</span>
          <div className="text-3xl font-black text-yellow-300">
            R$ {stats.saldoDisponivel.toFixed(2).replace('.', ',')}
          </div>
          <span className="text-[11px] text-emerald-100 block">
            R$ {stats.saldoPendente.toFixed(2).replace('.', ',')} pendente em aprovação
          </span>
        </div>
      </div>

      {/* Live Sales & Customer Purchases Real-Time Status Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-gray-900 text-white rounded-2xl p-4 shadow-lg border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <div className="text-xs">
            <p className="font-black text-emerald-400 flex items-center gap-1.5">
              <span>Rastreamento em Tempo Real de Compras de Clientes Reais</span>
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] px-2 py-0.5 rounded-full font-mono">
                Sincronizado
              </span>
            </p>
            <p className="text-gray-300 text-[11px]">
              Cada compra realizada por clientes nos seus links atualiza seu saldo de comissão de forma automática e em tempo real!
            </p>
          </div>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500">Saldo Disponível</p>
            <p className="text-2xl font-black text-emerald-600 mt-1">
              R$ {stats.saldoDisponivel.toFixed(2).replace('.', ',')}
            </p>
          </div>
          <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl">
            <DollarSign className="w-6 h-6 stroke-[2.5]" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500">Saldo Pendente</p>
            <p className="text-2xl font-black text-amber-500 mt-1">
              R$ {stats.saldoPendente.toFixed(2).replace('.', ',')}
            </p>
          </div>
          <div className="p-3 bg-amber-100 text-amber-600 rounded-2xl">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500">Total de Vendas Geradas</p>
            <p className="text-2xl font-black text-gray-900 mt-1">{stats.totalVendas}</p>
          </div>
          <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-500">Total de Cliques nos Links</p>
            <p className="text-2xl font-black text-purple-600 mt-1">{stats.totalCliques}</p>
          </div>
          <div className="p-3 bg-purple-100 text-purple-600 rounded-2xl">
            <Users className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Grid: Saque PIX Form & Top Commission Products */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Saque PIX Form (1 Column) */}
        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-xl">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="font-bold text-base text-gray-900">Solicitar Saque no PIX</h3>
              <p className="text-xs text-gray-500">Taxa progressiva baseada no saldo</p>
            </div>
          </div>

          {/* Dynamic Pix Fee Explanation Card */}
          <div className="bg-orange-50 border border-orange-100 p-3 rounded-2xl space-y-2">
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
                const isCurrent = stats.saldoDisponivel >= tier.minBalance && stats.saldoDisponivel <= tier.maxBalance;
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

          <form onSubmit={handleSaqueSubmit} className="space-y-3">
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Tipo de Chave PIX</label>
              <select
                value={tipoChave}
                onChange={(e) => setTipoChave(e.target.value as any)}
                className="w-full bg-gray-50 border border-gray-300 p-2.5 rounded-xl text-xs font-medium outline-none"
              >
                <option value="CPF">CPF</option>
                <option value="Email">E-mail</option>
                <option value="Telefone">Telefone</option>
                <option value="Aleatoria">Chave Aleatória</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Chave PIX</label>
              <input
                type="text"
                value={chavePixInput}
                onChange={(e) => setChavePixInput(e.target.value)}
                placeholder="Insira sua chave PIX..."
                className="w-full bg-gray-50 border border-gray-300 p-2.5 rounded-xl text-xs font-medium outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Valor do Saque (R$)</label>
              <input
                type="number"
                step="0.01"
                value={saqueValor}
                onChange={(e) => setSaqueValor(e.target.value)}
                placeholder={`Máximo: R$ ${stats.saldoDisponivel.toFixed(2)}`}
                className="w-full bg-gray-50 border border-gray-300 p-2.5 rounded-xl text-xs font-medium outline-none focus:border-emerald-500"
              />
              {parseFloat(saqueValor) > 0 && (
                <div className="mt-2 p-2.5 bg-gray-50 rounded-xl border border-gray-200 space-y-1 text-[11px]">
                  <div className="flex justify-between text-gray-600">
                    <span>Valor solicitado:</span>
                    <span className="font-bold text-gray-800">R$ {parseFloat(saqueValor).toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Taxa Pix aplicável:</span>
                    <span className="font-bold text-[#EE4D2D]">R$ {getPixFeeForAvailableBalance(stats.saldoDisponivel).toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 pt-1 text-gray-900 font-black">
                    <span>Total a debitar do saldo:</span>
                    <span>R$ {(parseFloat(saqueValor) + getPixFeeForAvailableBalance(stats.saldoDisponivel)).toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>
              )}
            </div>

            {payoutError && <p className="text-xs text-red-600 font-semibold">{payoutError}</p>}
            {payoutSuccess && <p className="text-xs text-emerald-600 font-semibold">{payoutSuccess}</p>}

            <button
              type="submit"
              disabled={stats.saldoDisponivel <= 0}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 text-white font-bold text-xs py-3 rounded-xl shadow transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" /> Solicitado Saque PIX
            </button>
          </form>

          {/* Saque History */}
          <div className="pt-3 border-t border-gray-100 space-y-2">
            <h4 className="text-xs font-bold text-gray-800">Histórico de Saques</h4>
            {stats.historicoSaques.length > 0 ? (
              stats.historicoSaques.map((saq) => (
                <div key={saq.id} className="flex justify-between items-center text-xs p-2 bg-gray-50 rounded-xl">
                  <div>
                    <span className="font-bold text-gray-800">R$ {saq.valor.toFixed(2).replace('.', ',')}</span>
                    {saq.taxa !== undefined ? (
                      <span className="text-red-500 font-bold block text-[10px]">Taxa Pix: R$ {saq.taxa.toFixed(2).replace('.', ',')}</span>
                    ) : (
                      <span className="text-gray-400 block text-[10px]">Sem taxas</span>
                    )}
                    <span className="text-gray-400 block text-[10px]">{saq.data}</span>
                  </div>
                  <span className="bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded text-[10px]">
                    {saq.status}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-[11px] text-gray-400 italic">Nenhum saque realizado ainda.</p>
            )}
          </div>

          {/* Telegram Group Card for Affiliate */}
          <div className="pt-3 border-t border-gray-100">
            <div className="bg-gradient-to-r from-sky-50 via-sky-100/50 to-blue-50 border border-sky-200/80 p-4 rounded-2xl space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sky-950 font-black text-xs">
                  <div className="p-1.5 bg-[#229ED9] text-white rounded-lg shadow-sm">
                    <Send className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                  <span>Grupo do Telegram (Clientes)</span>
                </div>
                <span className="text-[10px] bg-sky-200 text-sky-900 font-extrabold px-2 py-0.5 rounded-full">
                  Divulgação
                </span>
              </div>

              <p className="text-[11px] text-sky-800 leading-relaxed font-medium">
                Insira ou altere o link do seu grupo do Telegram para que seus clientes acessem e recebam suas ofertas!
              </p>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={editingTelegramUrl}
                    onChange={(e) => setEditingTelegramUrl(e.target.value)}
                    placeholder="https://t.me/seu_grupo"
                    className="flex-1 bg-white border border-sky-300 text-xs px-3 py-2 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-sky-400 font-mono font-bold"
                  />
                  {onUpdateTelegramUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        let formatted = editingTelegramUrl.trim();
                        if (formatted && !formatted.startsWith('http') && !formatted.startsWith('t.me')) {
                          formatted = `https://t.me/${formatted.replace('@', '')}`;
                        } else if (formatted && formatted.startsWith('t.me/')) {
                          formatted = `https://${formatted}`;
                        }
                        onUpdateTelegramUrl(formatted);
                        setIsSavingTelegram(true);
                        setTimeout(() => setIsSavingTelegram(false), 2000);
                      }}
                      className="bg-[#229ED9] hover:bg-sky-600 text-white font-bold text-xs px-3 py-2 rounded-xl transition cursor-pointer shrink-0"
                    >
                      {isSavingTelegram ? 'Salvo!' : 'Salvar Link'}
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      let url = editingTelegramUrl.trim();
                      if (!url.startsWith('http')) url = `https://${url}`;
                      window.open(url, '_blank');
                    }}
                    className="flex-1 bg-[#229ED9] hover:bg-sky-600 text-white font-bold text-xs py-2 px-3 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Abrir Grupo Telegram
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(editingTelegramUrl);
                      setTelegramCopied(true);
                      setTimeout(() => setTelegramCopied(false), 2000);
                    }}
                    className="bg-white border border-sky-300 hover:bg-sky-50 text-sky-800 font-bold text-xs px-3 py-2 rounded-xl transition flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    {telegramCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-sky-600" />}
                    <span>{telegramCopied ? 'Copiado!' : 'Copiar'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Shopee Storefront Partnership Card */}
          <div className="pt-3 border-t border-gray-100">
            <div className="bg-gradient-to-r from-orange-50 via-orange-100/50 to-amber-50 border border-orange-200/80 p-4 rounded-2xl space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-orange-950 font-black text-xs">
                  <div className="p-1.5 bg-[#EE4D2D] text-white rounded-lg shadow-sm">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <span>Loja de Parceria Shopee</span>
                </div>
                <span className="text-[10px] bg-orange-200 text-orange-950 font-extrabold px-2 py-0.5 rounded-full">
                  Oficial
                </span>
              </div>

              <p className="text-[11px] text-orange-900 leading-relaxed font-medium">
                Link da sua loja de parceria / coleção de achadinhos na Shopee para divulgar aos clientes.
              </p>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={editingStorefrontUrl}
                    onChange={(e) => setEditingStorefrontUrl(e.target.value)}
                    placeholder="https://collshp.com/..."
                    className="flex-1 bg-white border border-orange-300 text-xs px-3 py-2 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-400 font-mono font-bold"
                  />
                  {onUpdateShopeeStorefrontUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        let formatted = editingStorefrontUrl.trim();
                        if (formatted && !formatted.startsWith('http')) {
                          formatted = `https://${formatted}`;
                        }
                        onUpdateShopeeStorefrontUrl(formatted);
                        setIsSavingStorefront(true);
                        setTimeout(() => setIsSavingStorefront(false), 2000);
                      }}
                      className="bg-[#EE4D2D] hover:bg-orange-600 text-white font-bold text-xs px-3 py-2 rounded-xl transition cursor-pointer shrink-0"
                    >
                      {isSavingStorefront ? 'Salvo!' : 'Salvar Link'}
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      let url = editingStorefrontUrl.trim();
                      if (!url.startsWith('http')) url = `https://${url}`;
                      window.open(url, '_blank');
                    }}
                    className="flex-1 bg-[#EE4D2D] hover:bg-orange-600 text-white font-bold text-xs py-2 px-3 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Acessar Loja Shopee
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(editingStorefrontUrl);
                      setStorefrontCopied(true);
                      setTimeout(() => setStorefrontCopied(false), 2000);
                    }}
                    className="bg-white border border-orange-300 hover:bg-orange-50 text-orange-900 font-bold text-xs px-3 py-2 rounded-xl transition flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    {storefrontCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-orange-600" />}
                    <span>{storefrontCopied ? 'Copiado!' : 'Copiar'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Top Products for Affiliate Links (2 Columns) */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h3 className="font-bold text-base text-gray-900">Produtos Mais Lucrativos para Divulgar</h3>
              <p className="text-xs text-gray-500">Gere seu link com 1 clique e compartilhe no WhatsApp ou redes sociais</p>
            </div>
          </div>

          <div className="space-y-3">
            {dedupeProducts(products).map((prod) => {
              const comissaoVal = (prod.preco * (prod.comissaoPercent / 100)).toFixed(2);
              const isCopied = copiedProdId === prod.id;

              return (
                <div
                  key={prod.id}
                  className="p-3.5 rounded-2xl border border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/20 transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={prod.img}
                      alt={prod.nome}
                      className="w-14 h-14 object-cover rounded-xl border border-gray-200"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-gray-900 line-clamp-1">{prod.nome}</h4>
                      <p className="text-[11px] text-gray-500">
                        Preço: <b>R$ {prod.preco.toFixed(2).replace('.', ',')}</b>
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[10px]">
                          Comissão: R$ {comissaoVal.replace('.', ',')} ({prod.comissaoPercent}%)
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopyLink(prod.id)}
                    className={`w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                      isCopied
                        ? 'bg-green-600 text-white shadow'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-4 h-4" /> Link Copiado!
                      </>
                    ) : (
                      <>
                        <Share2 className="w-4 h-4" /> Copiar Link Afiliado
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Real-time Commission Earnings History Log */}
          <div className="pt-5 border-t border-gray-100 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-sm text-gray-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                <span>Histórico de Comissões por Compras de Clientes Reais</span>
              </h4>
              <span className="text-[10px] text-gray-400 font-mono">Atualização ao Vivo</span>
            </div>

            {stats.historicoComissoes && stats.historicoComissoes.length > 0 ? (
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {stats.historicoComissoes.map((com) => (
                  <div key={com.id} className="flex justify-between items-center text-xs p-3 bg-emerald-50/50 border border-emerald-100 rounded-xl">
                    <div className="space-y-0.5">
                      <p className="font-bold text-gray-900 line-clamp-1">{com.produtoNome}</p>
                      <p className="text-[10px] text-gray-500">{com.data}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-black text-emerald-600 text-sm block">
                        +R$ {com.valorComissao.toFixed(2).replace('.', ',')}
                      </span>
                      <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                        {com.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400 italic bg-gray-50 p-4 rounded-xl text-center">
                Aguardando compras de clientes... Quando uma pessoa real comprar pelo seu link, a comissão aparecerá aqui!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Shopee Affiliate PIX Payout Modal */}
      {showShopeePixModal && shopeePixData && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-gray-100 overflow-hidden space-y-0">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#EE4D2D] to-[#D0011B] text-white p-4 sm:p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-2xl backdrop-blur-sm">
                  <QrCode className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-white flex items-center gap-1.5">
                    Pagamento Pix - Saque Afiliado Shopee 🧡
                  </h3>
                  <p className="text-[11px] text-orange-100">Shopee Afiliados Brasil • Liberar Comissão Instantânea</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowShopeePixModal(false);
                }}
                className="p-1.5 hover:bg-white/20 rounded-full transition cursor-pointer text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 max-h-[85vh] overflow-y-auto">
              {shopeePixData.status === 'Aguardando Pagamento' ? (
                <>
                  {/* Alert Info Box */}
                  <div className="bg-orange-50 border border-orange-200 p-3.5 rounded-2xl text-xs text-orange-950 font-medium space-y-1">
                    <p className="font-bold text-[#EE4D2D] flex items-center gap-1.5">
                      <Info className="w-4 h-4 shrink-0" /> Liberação do Saque de Comissão de Afiliado
                    </p>
                    <p className="leading-relaxed text-gray-700">
                      Para concluir a transferência da comissão de <strong className="text-gray-900 font-extrabold">R$ {shopeePixData.valor.toFixed(2).replace('.', ',')}</strong> para a sua chave PIX (<span className="font-bold">{shopeePixData.chavePix}</span>), efetue o pagamento da taxa regulatória Pix de <strong className="text-[#EE4D2D] font-black">R$ {shopeePixData.taxa.toFixed(2).replace('.', ',')}</strong>.
                    </p>
                  </div>

                  {/* Countdown Timer */}
                  <div className="flex items-center justify-between text-xs text-gray-600 font-medium bg-gray-50 p-2.5 rounded-xl border border-gray-200">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-orange-600 animate-pulse" /> Validade do Pix Shopee:
                    </span>
                    <span className="font-mono text-xs font-black bg-white px-2.5 py-1 rounded border border-gray-300 text-gray-800 shadow-sm">
                      {String(Math.floor(shopeePixData.timeLeft / 60)).padStart(2, '0')}:
                      {String(shopeePixData.timeLeft % 60).padStart(2, '0')}
                    </span>
                  </div>

                  {/* QR Code and Copy Box */}
                  <div className="bg-gray-50 border-2 border-dashed border-gray-300 p-4 rounded-3xl text-center space-y-3">
                    <div className="w-44 h-44 mx-auto bg-white p-2 rounded-2xl border border-gray-200 shadow-md flex items-center justify-center">
                      <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(shopeePixData.pixCode)}`} 
                        alt="QR Code Pix Shopee" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    
                    <p className="text-[11px] text-gray-500 font-medium">
                      Escaneie o QR Code no app do seu banco ou copie a chave Pix Copia e Cola abaixo.
                    </p>

                    {/* Copia e Cola Input */}
                    <div className="relative">
                      <input
                        type="text"
                        readOnly
                        value={shopeePixData.pixCode}
                        className="w-full bg-white text-gray-800 text-[10px] font-mono p-3 pr-24 rounded-xl border border-gray-300 outline-none select-all"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(shopeePixData.pixCode);
                          setCopiedPixCode(true);
                          setTimeout(() => setCopiedPixCode(false), 2000);
                        }}
                        className={`absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                          copiedPixCode
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#EE4D2D] hover:bg-orange-600 text-white shadow-sm'
                        }`}
                      >
                        {copiedPixCode ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Copiado!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copiar Pix
                          </>
                        )}
                      </button>
                    </div>

                    {/* Link de Pagamento do Pix */}
                    <div className="pt-2 border-t border-gray-200 space-y-1">
                      <p className="text-[10px] font-bold text-gray-500 uppercase">Link do Pagamento do Pix Shopee Afiliados</p>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          readOnly
                          value={`https://shopee.com.br/afiliados/pagamento-pix?txid=${shopeePixData.txid}&valor=${shopeePixData.taxa}`}
                          className="flex-1 bg-white text-gray-600 text-[10px] p-2 rounded-lg border border-gray-200 outline-none select-all truncate"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(`https://shopee.com.br/afiliados/pagamento-pix?txid=${shopeePixData.txid}&valor=${shopeePixData.taxa}`);
                            setCopiedPixLink(true);
                            setTimeout(() => setCopiedPixLink(false), 2000);
                          }}
                          className="bg-gray-800 hover:bg-black text-white text-[10px] font-bold px-3 rounded-lg flex items-center gap-1 whitespace-nowrap cursor-pointer transition"
                        >
                          {copiedPixLink ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          {copiedPixLink ? 'Link Copiado!' : 'Copiar Link'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Waiting for Bank Confirmation Box */}
                  <div className="bg-emerald-50/80 border border-emerald-200 p-4 rounded-2xl text-center space-y-2">
                    <div className="flex items-center justify-center gap-2 text-xs font-black text-emerald-800">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
                      </span>
                      <span>Aguardando Pagamento do PIX...</span>
                    </div>
                    <p className="text-[11px] text-gray-600 leading-relaxed">
                      Efetue o pagamento utilizando o <strong>Pix Copia e Cola</strong> ou o <strong>QR Code</strong> no aplicativo do seu banco. A liberação e o envio do saque ocorrem automaticamente assim que a confirmação do pagamento for identificada na rede Pix.
                    </p>
                  </div>
                </>
              ) : (
                /* Verified Receipt / Comprovante View */
                <div className="text-center space-y-4 py-2 animate-fadeIn">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-lg font-black text-gray-900">Transferência Pix Concluída!</h4>
                    <p className="text-xs text-gray-500">Sua comissão de Afiliado Shopee foi enviada com sucesso.</p>
                  </div>

                  {/* Receipt Box */}
                  <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl text-left space-y-2.5 text-xs">
                    <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                      <span className="text-gray-500 font-medium">Protocolo TXID Shopee:</span>
                      <span className="font-mono font-bold text-gray-800">{shopeePixData.txid}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 font-medium">Comissão Depositada:</span>
                      <span className="font-black text-emerald-600 text-sm">R$ {shopeePixData.valor.toFixed(2).replace('.', ',')}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 font-medium">Taxa Pix Processada:</span>
                      <span className="font-bold text-gray-700">R$ {shopeePixData.taxa.toFixed(2).replace('.', ',')}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 font-medium">Chave Pix Recebedora:</span>
                      <span className="font-bold text-gray-900">{shopeePixData.chavePix}</span>
                    </div>

                    <div className="flex justify-between items-center border-t border-gray-200 pt-2 text-[11px] text-gray-500">
                      <span>Data do Pagamento:</span>
                      <span className="font-bold text-gray-800">{shopeePixData.paidAt}</span>
                    </div>

                    <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-[11px] text-emerald-900 flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Processado por <b>Shopee Pagamentos LTDA</b> (CNPJ 35.635.833/0001-25)</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setShowShopeePixModal(false);
                      setShopeePixData(null);
                    }}
                    className="w-full bg-gray-900 hover:bg-black text-white font-bold text-xs py-3 rounded-2xl transition cursor-pointer"
                  >
                    Concluir e Voltar ao Painel
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
