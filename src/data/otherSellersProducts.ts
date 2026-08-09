import { Product } from '../types';

export interface OtherSellerTemplate {
  nome: string;
  preco: number;
  precoOriginal: number;
  categoria: string;
  img: string;
  comissaoPercent: number;
  vendedorNome: string;
  vendedorEstado: string;
  vendedorWhatsapp: string;
  vendedorRating: number;
  descricao: string;
  estoque: number;
}

export const OTHER_SELLERS_TEMPLATES: OtherSellerTemplate[] = [
  {
    nome: 'Mochila Maternidade Impermeável Térmica para Bebê Multifuncional',
    preco: 64.90,
    precoOriginal: 120.00,
    categoria: 'Bebês',
    img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
    comissaoPercent: 14,
    vendedorNome: 'BabyKids Shopee BR',
    vendedorEstado: 'MG',
    vendedorWhatsapp: '5531988887777',
    vendedorRating: 4.9,
    descricao: 'Bolsa mochila de maternidade impermeável com compartimento térmico para mamadeiras, suporte para lenços umedecidos e alças ergonômicas.',
    estoque: 85,
  },
  {
    nome: 'Teclado Mecânico Gamer RGB Anti-Ghosting Switch Azul ABNT2 Shopee Tech',
    preco: 149.00,
    precoOriginal: 299.00,
    categoria: 'Eletrônicos',
    img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
    comissaoPercent: 15,
    vendedorNome: 'GamerZone Shopee Oficial',
    vendedorEstado: 'PR',
    vendedorWhatsapp: '5541999991111',
    vendedorRating: 4.8,
    descricao: 'Teclado mecânico gamer com retroiluminação RGB personalizável, switches de alta durabilidade e padrão ABNT2 com teclas numéricas.',
    estoque: 60,
  },
  {
    nome: 'Kit 10 Pares de Meia Soquete em Algodão Invisível com Silicone',
    preco: 24.90,
    precoOriginal: 49.90,
    categoria: 'Moda Masculina',
    img: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=600&q=80',
    comissaoPercent: 15,
    vendedorNome: 'AtacadoMeias Shopee SP',
    vendedorEstado: 'SP',
    vendedorWhatsapp: '5511977778888',
    vendedorRating: 4.8,
    descricao: 'Meias invisíveis em algodão com elastano. Possuem silicone de fixa no calcanhar para não escorregar durante a caminhada.',
    estoque: 250,
  },
  {
    nome: 'Umidificador e Aromatizador de Ar Ultrassônico LED 300ml RGB',
    preco: 45.90,
    precoOriginal: 89.90,
    categoria: 'Casa & Decoração',
    img: 'https://images.unsplash.com/photo-1546554137-f86b9593a222?auto=format&fit=crop&w=600&q=80',
    comissaoPercent: 12,
    vendedorNome: 'BemEstar Shopee BR',
    vendedorEstado: 'DF',
    vendedorWhatsapp: '5561999996666',
    vendedorRating: 4.8,
    descricao: 'Umidificador purificador de ar silencioso com iluminação LED suave. Compatível com essências aromáticas à base de água.',
    estoque: 90,
  },
  {
    nome: 'Caixa de Som Bluetooth 20W À Prova D\'Água IPX7 Bateria 12h Shopee Sound',
    preco: 119.90,
    precoOriginal: 220.00,
    categoria: 'Eletrônicos',
    img: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80',
    comissaoPercent: 14,
    vendedorNome: 'AudioMax Shopee Oficial',
    vendedorEstado: 'RS',
    vendedorWhatsapp: '5551988885555',
    vendedorRating: 4.9,
    descricao: 'Caixa de som portátil Bluetooth com graves potentes, rádio FM, suporte a cartão Micro SD e resistência à água.',
    estoque: 70,
  },
  {
    nome: 'Mini Processador e Triturador Manual de Alimentos 3 Lâminas 500ml',
    preco: 18.90,
    precoOriginal: 39.90,
    categoria: 'Casa & Decoração',
    img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=600&q=80',
    comissaoPercent: 18,
    vendedorNome: 'Utilidades Shopee Oficial',
    vendedorEstado: 'PR',
    vendedorWhatsapp: '5541988887777',
    vendedorRating: 4.8,
    descricao: 'Processador de puxe rápido com 3 lâminas afiadas em inox. Pica cebola, alho e temperos sem cheiro nas mãos.',
    estoque: 300,
  }
];

export function createRandomOtherSellerProduct(): Product {
  const template = OTHER_SELLERS_TEMPLATES[Math.floor(Math.random() * OTHER_SELLERS_TEMPLATES.length)];
  const timestamp = Date.now();
  const randomSuffix = Math.floor(Math.random() * 9000 + 1000);
  
  return {
    id: `prod-shopee-live-${timestamp}-${randomSuffix}`,
    nome: `${template.nome} - Loja #${randomSuffix}`,
    preco: template.preco,
    precoOriginal: template.precoOriginal,
    categoria: template.categoria,
    img: template.img,
    comissaoPercent: template.comissaoPercent,
    vendedorId: `vend-shopee-${randomSuffix}`,
    vendedorNome: template.vendedorNome,
    vendedorEstado: template.vendedorEstado,
    vendedorWhatsapp: template.vendedorWhatsapp,
    vendedorRating: template.vendedorRating,
    vendasCount: Math.floor(Math.random() * 50 + 10),
    rating: 4.9,
    reviewsCount: Math.floor(Math.random() * 20 + 5),
    descricao: template.descricao,
    estoque: template.estoque,
    freteGratis: true,
    indicado: true,
    flashSale: Math.random() > 0.5,
    criadoEm: timestamp,
    reviews: [
      {
        id: `rev-live-${randomSuffix}`,
        userName: 'Cliente Shopee BR',
        rating: 5,
        date: 'Hoje',
        comment: 'Produto conforme anúncio do app Shopee! Entrega rápida e produto muito bom.'
      }
    ]
  };
}
