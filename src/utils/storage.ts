import { Product, CartItem, Order, UserProfile, AffiliateStats } from '../types';
import { INITIAL_PRODUCTS } from '../data/initialProducts';

const STORAGE_KEYS = {
  PRODUCTS: 'shopee_br_products_v2',
  CART: 'shopee_br_cart_v1',
  ORDERS: 'shopee_br_orders_v1',
  USER: 'shopee_br_user_v1',
  AFFILIATE: 'shopee_br_affiliate_v2',
};

export const dedupeProducts = (products: Product[]): Product[] => {
  if (!Array.isArray(products)) return [];
  const seenIds = new Set<string>();
  const result: Product[] = [];

  for (const prod of products) {
    if (!prod || !prod.id || !prod.nome) continue;
    const idKey = prod.id.trim();

    if (seenIds.has(idKey)) {
      continue;
    }
    seenIds.add(idKey);
    result.push(prod);
  }

  return result;
};

export const getStoredProducts = (): Product[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (!data) {
      const dedupedInitial = dedupeProducts(INITIAL_PRODUCTS);
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(dedupedInitial));
      return dedupedInitial;
    }
    const parsed = JSON.parse(data);
    const deduped = dedupeProducts(Array.isArray(parsed) ? parsed : INITIAL_PRODUCTS);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(deduped));
    return deduped;
  } catch (e) {
    console.error('Erro ao ler produtos:', e);
    return dedupeProducts(INITIAL_PRODUCTS);
  }
};

export const saveStoredProducts = (products: Product[]) => {
  try {
    const deduped = dedupeProducts(products);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(deduped));
  } catch (e) {
    console.error('Erro ao salvar produtos:', e);
  }
};

export const getStoredCart = (): CartItem[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.CART);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
};

export const saveStoredCart = (cart: CartItem[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  } catch (e) {
    console.error('Erro ao salvar carrinho:', e);
  }
};

export const getStoredOrders = (): Order[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.ORDERS);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
};

export const saveStoredOrders = (orders: Order[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  } catch (e) {
    console.error('Erro ao salvar pedidos:', e);
  }
};

export const getStoredUser = (): UserProfile => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    if (!data) {
      const defaultUser: UserProfile = {
        uid: 'user-demo-br-1',
        nome: 'Cliente Shopee BR',
        email: 'cliente@shopeemarketplace.com.br',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        chavePix: '12345678901',
        tipoChavePix: 'CPF'
      };
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(defaultUser));
      return defaultUser;
    }
    return JSON.parse(data);
  } catch (e) {
    return {
      uid: 'user-demo-br-1',
      nome: 'Cliente Shopee BR',
      email: 'cliente@shopeemarketplace.com.br',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    };
  }
};

export const saveStoredUser = (user: UserProfile) => {
  try {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  } catch (e) {
    console.error('Erro ao salvar usuario:', e);
  }
};

export const getStoredAffiliateStats = (): AffiliateStats => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.AFFILIATE);
    if (!data) {
      const defaultAffiliate: AffiliateStats = {
        saldoDisponivel: 128.50,
        saldoPendente: 42.00,
        totalVendas: 14,
        totalCliques: 320,
        historicoComissoes: [
          {
            id: 'com-1',
            produtoNome: 'Fritadeira Elétrica Sem Óleo Mondial Family 4L',
            valorComissao: 31.18,
            data: '07/08/2026',
            status: 'Liberado'
          },
          {
            id: 'com-2',
            produtoNome: 'Fone de Ouvido Sem Fio Bluetooth Xiaomi Redmi Buds 4',
            valorComissao: 12.58,
            data: '06/08/2026',
            status: 'Liberado'
          },
          {
            id: 'com-3',
            produtoNome: 'Copo Térmico de Cerveja Stanley Inox com Abridor',
            valorComissao: 14.98,
            data: '05/08/2026',
            status: 'Pendente'
          }
        ],
        historicoSaques: [
          {
            id: 'saq-1',
            valor: 50.00,
            chavePix: '123***78901',
            data: '01/08/2026',
            status: 'Concluído'
          }
        ]
      };
      localStorage.setItem(STORAGE_KEYS.AFFILIATE, JSON.stringify(defaultAffiliate));
      return defaultAffiliate;
    }
    return JSON.parse(data);
  } catch (e) {
    return {
      saldoDisponivel: 0,
      saldoPendente: 0,
      totalVendas: 0,
      totalCliques: 0,
      historicoComissoes: [],
      historicoSaques: []
    };
  }
};

export const saveStoredAffiliateStats = (stats: AffiliateStats) => {
  try {
    localStorage.setItem(STORAGE_KEYS.AFFILIATE, JSON.stringify(stats));
  } catch (e) {
    console.error('Erro ao salvar estatisticas de afiliado:', e);
  }
};
