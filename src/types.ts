export interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  comment: string;
  commentImages?: string[];
}

export interface Product {
  id: string;
  nome: string;
  preco: number;
  precoOriginal?: number;
  categoria: string;
  img: string;
  comissaoPercent: number; // e.g. 10 for 10%
  vendedorId: string;
  vendedorNome: string;
  vendedorEstado: string; // e.g., 'SP', 'RJ'
  vendedorWhatsapp?: string;
  vendedorRating: number;
  vendasCount: number;
  rating: number;
  reviewsCount: number;
  descricao: string;
  estoque: number;
  freteGratis: boolean;
  indicado: boolean;
  flashSale?: boolean;
  criadoEm: number;
  reviews?: Review[];
}

export interface CartItem {
  product: Product;
  quantidade: number;
  variacao?: string;
  selecionado: boolean;
}

export type OrderStatus = 'Aguardando Pagamento' | 'Processando' | 'Enviado' | 'Entregue' | 'Cancelado';

export interface TrackingUpdate {
  data: string;
  local: string;
  status: string;
  detalhe: string;
}

export interface Order {
  id: string;
  itens: CartItem[];
  valorTotal: number;
  descontoAplicado: number;
  freteValor: number;
  metodoPagamento: 'PIX';
  status: OrderStatus;
  codigoPix?: string;
  codigoRastreio?: string;
  dataCriacao: string;
  compradorNome: string;
  compradorEmail: string;
  enderecoEntrega: {
    rua: string;
    numero: string;
    bairro: string;
    cidade: string;
    estado: string;
    cep: string;
  };
  rastreamentoHistorico?: TrackingUpdate[];
}

export interface UserAddress {
  rua: string;
  numero: string;
  bairro: string;
  cidade: string;
  estado: string;
  cep: string;
  complemento?: string;
}

export interface UserProfile {
  uid: string;
  nome: string;
  email: string;
  avatar: string;
  chavePix?: string;
  tipoChavePix?: 'CPF' | 'Email' | 'Telefone' | 'Aleatoria';
  endereco?: UserAddress;
}

export interface AffiliateStats {
  saldoDisponivel: number;
  saldoPendente: number;
  totalVendas: number;
  totalCliques: number;
  historicoComissoes: {
    id: string;
    produtoNome: string;
    valorComissao: number;
    data: string;
    status: 'Liberado' | 'Pendente';
  }[];
  historicoSaques: {
    id: string;
    valor: number;
    taxa?: number;
    chavePix: string;
    data: string;
    status: 'Concluído' | 'Em Processamento';
  }[];
}

export interface Coupon {
  codigo: string;
  descontoValor?: number;
  descontoPorcentagem?: number;
  freteGratis?: boolean;
  minimoCompra: number;
  descricao: string;
}
