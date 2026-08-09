import React, { useState } from 'react';
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  Zap, 
  MapPin, 
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Plus,
  Calendar,
  Activity,
  Check,
  Trash2,
  Sliders,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { Order, OrderStatus, TrackingUpdate } from '../types';

interface OrdersModalProps {
  orders: Order[];
  onPayPixAgain: (order: Order) => void;
  onUpdateOrders: (newOrders: Order[]) => void;
}

export const OrdersModal: React.FC<OrdersModalProps> = ({
  orders,
  onPayPixAgain,
  onUpdateOrders,
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('Todos');

  // Form states for manual tracking update per order ID
  const [activeFormOrderId, setActiveFormOrderId] = useState<string | null>(null);
  const [formStatus, setFormStatus] = useState('');
  const [formLocal, setFormLocal] = useState('');
  const [formDetail, setFormDetail] = useState('');
  const [formDate, setFormDate] = useState('');
  const [formStatusSelect, setFormStatusSelect] = useState<OrderStatus>('Processando');

  const filteredOrders = orders.filter((ord) => {
    if (filterStatus === 'Todos') return true;
    if (filterStatus === 'Aguardando PIX') return ord.status === 'Aguardando Pagamento';
    if (filterStatus === 'A Caminho') return ord.status === 'Processando' || ord.status === 'Enviado';
    if (filterStatus === 'Entregue') return ord.status === 'Entregue';
    return true;
  });

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'Aguardando Pagamento':
        return <span className="bg-amber-100 text-amber-800 font-bold px-2.5 py-1 rounded-full text-xs">Aguardando PIX</span>;
      case 'Processando':
        return <span className="bg-blue-100 text-blue-800 font-bold px-2.5 py-1 rounded-full text-xs">Em Embalagem</span>;
      case 'Enviado':
        return <span className="bg-purple-100 text-purple-800 font-bold px-2.5 py-1 rounded-full text-xs">Em Trânsito (A Caminho)</span>;
      case 'Entregue':
        return <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full text-xs">Entregue com Sucesso</span>;
      default:
        return <span className="bg-gray-100 text-gray-800 font-bold px-2.5 py-1 rounded-full text-xs">{status}</span>;
    }
  };

  // Helper to dynamically calculate consecutive daily tracking logs based on creation date & order status
  const getDefaultTrackingHistory = (order: Order): TrackingUpdate[] => {
    const baseDateStr = order.dataCriacao.split(' ')[0] || new Date().toLocaleDateString('pt-BR');
    
    const parseDate = (dStr: string) => {
      const parts = dStr.split('/');
      if (parts.length === 3) {
        return new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
      }
      return new Date();
    };

    const addDays = (date: Date, days: number) => {
      const result = new Date(date);
      result.setDate(result.getDate() + days);
      return result.toLocaleDateString('pt-BR');
    };

    const baseDate = parseDate(baseDateStr);

    const updates: TrackingUpdate[] = [
      {
        data: `${addDays(baseDate, 0)} 14:30`,
        local: 'São Paulo - SP',
        status: 'Pedido Recebido',
        detalhe: 'Recebemos o seu pedido em nossa plataforma. Aguardando confirmação de pagamento.'
      }
    ];

    if (order.status === 'Aguardando Pagamento') {
      return updates;
    }

    updates.push({
      data: `${addDays(baseDate, 0)} 14:32`,
      local: 'São Paulo - SP',
      status: 'Pagamento Confirmado',
      detalhe: 'Seu pagamento via PIX foi processado e aprovado instantaneamente. Preparando envio.'
    });

    if (order.status === 'Processando') {
      updates.push({
        data: `${addDays(baseDate, 1)} 09:15`,
        local: 'Centro de Distribuição Shopee - Cajamar / SP',
        status: 'Preparando Envio',
        detalhe: 'O vendedor está embalando o produto e gerando a documentação fiscal de transporte.'
      });
      return updates;
    }

    updates.push({
      data: `${addDays(baseDate, 1)} 10:20`,
      local: 'Centro de Distribuição Shopee - Cajamar / SP',
      status: 'Preparando Embalagem',
      detalhe: 'Pedido embalado, etiquetado e nota fiscal de transporte emitida.'
    });

    updates.push({
      data: `${addDays(baseDate, 2)} 15:45`,
      local: 'Agência Shopee Express - São Paulo / SP',
      status: 'Objeto Postado',
      detalhe: 'Seu pacote foi coletado pela transportadora e iniciou o trânsito diário.'
    });

    updates.push({
      data: `${addDays(baseDate, 3)} 08:30`,
      local: 'Unidade de Tratamento - Cajamar / SP',
      status: 'Em Trânsito',
      detalhe: 'Objeto em transferência da Unidade de Cajamar/SP para a agência distribuidora local.'
    });

    if (order.status === 'Enviado') {
      return updates;
    }

    updates.push({
      data: `${addDays(baseDate, 4)} 11:20`,
      local: 'Unidade de Distribuição - São Paulo / SP',
      status: 'Saiu para Entrega',
      detalhe: 'O objeto saiu para entrega ao destinatário. Aguarde no endereço indicado.'
    });

    updates.push({
      data: `${addDays(baseDate, 4)} 16:40`,
      local: `${order.enderecoEntrega.cidade} - ${order.enderecoEntrega.estado}`,
      status: 'Entregue',
      detalhe: 'Objeto entregue ao destinatário com sucesso. Obrigado por comprar conosco!'
    });

    return updates;
  };

  // Triggered when simulating the progression to the next day of delivery tracking
  const handleAdvanceTracking = (orderId: string) => {
    const updatedOrders = orders.map((ord) => {
      if (ord.id === orderId) {
        const currentHistory = ord.rastreamentoHistorico || getDefaultTrackingHistory(ord);
        let nextStatus: OrderStatus = ord.status;
        let newStatusLabel = '';
        let newStatusDetail = '';
        let local = '';

        const baseDateStr = ord.dataCriacao.split(' ')[0] || new Date().toLocaleDateString('pt-BR');
        const parseDate = (dStr: string) => {
          const parts = dStr.split('/');
          if (parts.length === 3) {
            return new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
          }
          return new Date();
        };
        const addDays = (date: Date, days: number) => {
          const r = new Date(date);
          r.setDate(r.getDate() + days);
          return r.toLocaleDateString('pt-BR');
        };
        const baseDate = parseDate(baseDateStr);
        // Calculate dynamic days based on how many logs already exist
        const dayNumber = currentHistory.length;

        if (ord.status === 'Aguardando Pagamento') {
          nextStatus = 'Processando';
          newStatusLabel = 'Pagamento Confirmado';
          newStatusDetail = 'Seu pagamento via PIX foi confirmado com sucesso. O vendedor está preparando o seu pacote para envio.';
          local = 'São Paulo - SP';
        } else if (ord.status === 'Processando') {
          nextStatus = 'Enviado';
          newStatusLabel = 'Objeto Postado';
          newStatusDetail = 'O vendedor postou seu objeto na agência de envio local. Ele já está a caminho de sua residência.';
          local = 'Centro de Distribuição Shopee - Cajamar / SP';
        } else if (ord.status === 'Enviado') {
          const hasOutForDelivery = currentHistory.some(h => h.status === 'Saiu para Entrega');
          if (!hasOutForDelivery) {
            newStatusLabel = 'Saiu para Entrega';
            newStatusDetail = 'O seu pacote saiu para entrega ao destinatário no endereço cadastrado. Por favor, aguarde no local!';
            local = 'Unidade de Distribuição Local';
          } else {
            nextStatus = 'Entregue';
            newStatusLabel = 'Objeto Entregue';
            newStatusDetail = 'Pedido entregue com sucesso ao destinatário. Obrigado por comprar com a Shopee BR!';
            local = `${ord.enderecoEntrega.cidade} - ${ord.enderecoEntrega.estado}`;
          }
        } else if (ord.status === 'Entregue') {
          newStatusLabel = 'Atualização Diária';
          newStatusDetail = 'Verificação de entrega pós-venda realizada com o cliente.';
          local = `${ord.enderecoEntrega.cidade} - ${ord.enderecoEntrega.estado}`;
        }

        const nextHistory = [
          ...currentHistory,
          {
            data: `${addDays(baseDate, dayNumber)} ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`,
            local,
            status: newStatusLabel,
            detalhe: newStatusDetail
          }
        ];

        return {
          ...ord,
          status: nextStatus,
          rastreamentoHistorico: nextHistory
        };
      }
      return ord;
    });
    onUpdateOrders(updatedOrders);
  };

  // Add custom manual tracking update
  const handleAddManualUpdateSubmit = (e: React.FormEvent, orderId: string) => {
    e.preventDefault();
    if (!formStatus.trim() || !formDetail.trim()) {
      alert('Por favor, informe pelo menos o Status e o Detalhe da atualização.');
      return;
    }

    const updatedOrders = orders.map((ord) => {
      if (ord.id === orderId) {
        const currentHistory = ord.rastreamentoHistorico || getDefaultTrackingHistory(ord);
        const newUpdate: TrackingUpdate = {
          data: formDate.trim() || new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
          local: formLocal.trim() || 'Unidade de Distribuição',
          status: formStatus.trim(),
          detalhe: formDetail.trim()
        };

        return {
          ...ord,
          status: formStatusSelect,
          rastreamentoHistorico: [...currentHistory, newUpdate]
        };
      }
      return ord;
    });

    onUpdateOrders(updatedOrders);
    
    // Reset Form
    setActiveFormOrderId(null);
    setFormStatus('');
    setFormLocal('');
    setFormDetail('');
    setFormDate('');
  };

  // Reset order tracking to default
  const handleResetTracking = (orderId: string) => {
    const updatedOrders = orders.map((ord) => {
      if (ord.id === orderId) {
        return {
          ...ord,
          status: 'Processando' as OrderStatus,
          rastreamentoHistorico: undefined
        };
      }
      return ord;
    });
    onUpdateOrders(updatedOrders);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2">
            <Package className="w-6 h-6 text-[#EE4D2D]" />
            <div>
              <h2 className="text-xl font-bold text-gray-900">Meus Pedidos & Rastreamento Diário</h2>
              <p className="text-xs text-gray-500">Acompanhe o status e a localização detalhada do seu envio dia a dia</p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {['Todos', 'Aguardando PIX', 'A Caminho', 'Entregue'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilterStatus(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                filterStatus === tab
                  ? 'bg-[#EE4D2D] text-white shadow'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="text-center py-12 space-y-3">
            <Package className="w-12 h-12 text-gray-300 mx-auto" />
            <p className="text-sm font-bold text-gray-700">Nenhum pedido encontrado nesta categoria.</p>
            <p className="text-xs text-gray-400">Faça sua primeira compra para acompanhar o rastreamento aqui!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map((ord) => {
              const trackingList = ord.rastreamentoHistorico || getDefaultTrackingHistory(ord);

              return (
                <div key={ord.id} className="bg-gray-50 rounded-3xl p-4 sm:p-5 border border-gray-200 space-y-5">
                  {/* Order Top Info */}
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-gray-200 pb-3">
                    <div>
                      <span className="text-xs font-black text-gray-900">Pedido #{ord.id}</span>
                      <span className="text-xs text-gray-400 ml-2">({ord.dataCriacao})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusBadge(ord.status)}
                      <span className="text-xs font-black text-[#EE4D2D]">
                        R$ {ord.valorTotal.toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                  </div>

                  {/* Items Preview */}
                  <div className="space-y-2">
                    {ord.itens.map((item) => (
                      <div key={item.product.id} className="flex items-center justify-between text-xs bg-white p-2.5 rounded-xl border border-gray-200">
                        <div className="flex items-center gap-3">
                          <img src={item.product.img} alt={item.product.nome} className="w-10 h-10 object-cover rounded-lg border" />
                          <div>
                            <p className="font-bold text-gray-900 line-clamp-1">{item.product.nome}</p>
                            <p className="text-[11px] text-gray-500">Qtd: {item.quantidade} x R$ {item.product.preco.toFixed(2)}</p>
                          </div>
                        </div>
                        <span className="font-bold text-gray-800">
                          R$ {(item.product.preco * item.quantidade).toFixed(2).replace('.', ',')}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Timeline Step Tracker */}
                  <div className="bg-white p-4 rounded-2xl border border-gray-200 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-2">
                      <p className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-[#EE4D2D]" /> Rastreamento do Envio:
                      </p>
                      <span className="font-mono text-[11px] text-gray-500">
                        Código: <b>{ord.codigoRastreio || 'BR129837192SP'}</b>
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-2 text-[10px] sm:text-xs text-center font-bold">
                      <div className="text-emerald-600">
                        <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-1">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        1. Realizado
                      </div>

                      <div className={ord.status !== 'Aguardando Pagamento' ? 'text-emerald-600' : 'text-gray-400'}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center mx-auto mb-1 ${
                          ord.status !== 'Aguardando Pagamento' ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-200'
                        }`}>
                          <Zap className="w-4 h-4" />
                        </div>
                        2. Pago (PIX)
                      </div>

                      <div className={ord.status === 'Enviado' || ord.status === 'Entregue' ? 'text-emerald-600' : 'text-gray-400'}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center mx-auto mb-1 ${
                          ord.status === 'Enviado' || ord.status === 'Entregue' ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-200'
                        }`}>
                          <Truck className="w-4 h-4" />
                        </div>
                        3. A Caminho
                      </div>

                      <div className={ord.status === 'Entregue' ? 'text-emerald-600' : 'text-gray-400'}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center mx-auto mb-1 ${
                          ord.status === 'Entregue' ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-200'
                        }`}>
                          <Package className="w-4 h-4" />
                        </div>
                        4. Entregue
                      </div>
                    </div>

                    {/* Day by Day Historical Updates */}
                    <div className="pt-3 border-t border-gray-100">
                      <h4 className="text-xs font-black text-gray-800 mb-3 flex items-center gap-1">
                        <Activity className="w-3.5 h-3.5 text-[#EE4D2D]" /> Histórico Diário de Atualizações
                      </h4>

                      <div className="relative pl-4 border-l-2 border-gray-200 space-y-4 ml-2">
                        {trackingList.map((update, idx) => {
                          const isLast = idx === trackingList.length - 1;
                          return (
                            <div key={idx} className="relative space-y-1">
                              {/* Dot pointer */}
                              <span className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border-2 bg-white ${
                                isLast ? 'border-[#EE4D2D] bg-[#EE4D2D] animate-ping' : 'border-gray-400'
                              }`} />
                              <span className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border-2 bg-white ${
                                isLast ? 'border-[#EE4D2D] bg-[#EE4D2D]' : 'border-gray-400'
                              }`} />

                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                <span className={`text-[11px] font-black uppercase ${
                                  isLast ? 'text-[#EE4D2D]' : 'text-gray-800'
                                }`}>
                                  {update.status}
                                </span>
                                <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
                                  <span className="font-semibold bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 flex items-center gap-0.5">
                                    <Calendar className="w-2.5 h-2.5" /> {update.data.split(' ')[0]}
                                  </span>
                                  {update.data.split(' ')[1] && (
                                    <span className="font-semibold bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 flex items-center gap-0.5">
                                      <Clock className="w-2.5 h-2.5" /> {update.data.split(' ')[1]}
                                    </span>
                                  )}
                                </div>
                              </div>

                              <p className="text-[10px] text-gray-500 font-bold flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-gray-400 shrink-0" /> Local: {update.local}
                              </p>

                              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                                {update.detalhe}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Tracking Actions */}
                    <div className="pt-3 border-t border-gray-100 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (activeFormOrderId === ord.id) {
                            setActiveFormOrderId(null);
                          } else {
                            setActiveFormOrderId(ord.id);
                            setFormStatus('');
                            setFormLocal('');
                            setFormDetail('');
                            setFormDate(new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }));
                            setFormStatusSelect(ord.status);
                          }
                        }}
                        className="bg-gray-800 hover:bg-black text-white font-extrabold text-[11px] px-3.5 py-2 rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-sm"
                      >
                        <Sliders className="w-3.5 h-3.5" />
                        {activeFormOrderId === ord.id ? 'Fechar Painel' : 'Nova Atualização de Rastreio'}
                      </button>

                      {ord.rastreamentoHistorico && (
                        <button
                          type="button"
                          onClick={() => handleResetTracking(ord.id)}
                          className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 font-extrabold text-[11px] px-3 py-2 rounded-xl transition flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Restaurar Histórico Original
                        </button>
                      )}
                    </div>

                    {/* Inline Manual Update Form */}
                    {activeFormOrderId === ord.id && (
                      <form 
                        onSubmit={(e) => handleAddManualUpdateSubmit(e, ord.id)}
                        className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-3 text-xs animate-fadeIn"
                      >
                        <div className="flex items-center gap-1.5 border-b border-gray-200 pb-1.5">
                          <Plus className="w-4 h-4 text-[#EE4D2D]" />
                          <span className="font-black text-gray-800">Nova Atualização Diária Customizada</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-black text-gray-500 mb-1 uppercase">Nome da Atualização (Status)</label>
                            <input
                              type="text"
                              value={formStatus}
                              onChange={(e) => setFormStatus(e.target.value)}
                              placeholder="Ex: Recebido em Curitiba / Saiu para entrega"
                              className="w-full bg-white border border-gray-300 p-2 rounded-lg text-xs outline-none focus:border-[#EE4D2D]"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-black text-gray-500 mb-1 uppercase">Local da Movimentação</label>
                            <input
                              type="text"
                              value={formLocal}
                              onChange={(e) => setFormLocal(e.target.value)}
                              placeholder="Ex: Unidade Aduaneira de Curitiba / PR"
                              className="w-full bg-white border border-gray-300 p-2 rounded-lg text-xs outline-none focus:border-[#EE4D2D]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-black text-gray-500 mb-1 uppercase">Data e Hora do Evento</label>
                            <input
                              type="text"
                              value={formDate}
                              onChange={(e) => setFormDate(e.target.value)}
                              placeholder="Ex: DD/MM/AAAA HH:MM"
                              className="w-full bg-white border border-gray-300 p-2 rounded-lg text-xs font-mono outline-none focus:border-[#EE4D2D]"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-black text-gray-500 mb-1 uppercase">Alterar Status Geral do Pedido</label>
                            <select
                              value={formStatusSelect}
                              onChange={(e) => setFormStatusSelect(e.target.value as OrderStatus)}
                              className="w-full bg-white border border-gray-300 p-2 rounded-lg text-xs outline-none focus:border-[#EE4D2D]"
                            >
                              <option value="Aguardando Pagamento">Aguardando PIX</option>
                              <option value="Processando">Em Embalagem (Processando)</option>
                              <option value="Enviado">Em Trânsito (Enviado)</option>
                              <option value="Entregue">Entregue</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-black text-gray-500 mb-1 uppercase">Mensagem de Detalhe Detalhada</label>
                          <textarea
                            value={formDetail}
                            onChange={(e) => setFormDetail(e.target.value)}
                            rows={2}
                            placeholder="Ex: Objeto recebido pelos Correios do Brasil. Aguardando liberação da fiscalização alfandegária..."
                            className="w-full bg-white border border-gray-300 p-2 rounded-lg text-xs outline-none focus:border-[#EE4D2D]"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-[#EE4D2D] hover:bg-orange-600 text-white font-extrabold text-xs py-2 rounded-xl transition flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Check className="w-4 h-4" /> Registrar Atualização de Rastreio
                        </button>
                      </form>
                    )}
                  </div>

                  {ord.status === 'Aguardando Pagamento' && (
                    <button
                      onClick={() => onPayPixAgain(ord)}
                      className="w-full bg-[#EE4D2D] hover:bg-orange-600 text-white font-bold text-xs py-2.5 rounded-xl transition flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Zap className="w-4 h-4 fill-current text-yellow-300" />
                      Pagar Agora no PIX
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
