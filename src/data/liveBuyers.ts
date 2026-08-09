export interface LiveBuyer {
  nome: string;
  cidade: string;
  estado: string;
  avatar?: string;
}

export const BRAZILIAN_BUYERS: LiveBuyer[] = [
  { nome: 'Mariana Silva Santos', cidade: 'São Paulo', estado: 'SP' },
  { nome: 'Lucas Gabriel Oliveira', cidade: 'Rio de Janeiro', estado: 'RJ' },
  { nome: 'Fernanda Lima Alencar', cidade: 'Belo Horizonte', estado: 'MG' },
  { nome: 'Gabriel Souza Ribeiro', cidade: 'Curitiba', estado: 'PR' },
  { nome: 'Ana Beatriz Mendes', cidade: 'Florianópolis', estado: 'SC' },
  { nome: 'Roberto Carlos Alves', cidade: 'Salvador', estado: 'BA' },
  { nome: 'Camila Fernandes Costa', cidade: 'Porto Alegre', estado: 'RS' },
  { nome: 'Diego Henrique Rocha', cidade: 'Goiânia', estado: 'GO' },
  { nome: 'Juliana Paes Martins', cidade: 'Campinas', estado: 'SP' },
  { nome: 'Matheus Vinícius Lima', cidade: 'Fortaleza', estado: 'CE' },
  { nome: 'Patrícia Nogueira', cidade: 'Recife', estado: 'PE' },
  { nome: 'Thiago Barbosa Neves', cidade: 'Brasília', estado: 'DF' },
  { nome: 'Isabela Prado Xavier', cidade: 'Vitória', estado: 'ES' },
  { nome: 'Rafael Castro Farias', cidade: 'Manaus', estado: 'AM' },
  { nome: 'Aline Pires de Carvalho', cidade: 'Belém', estado: 'PA' },
  { nome: 'Eduardo Guimarães', cidade: 'Campo Grande', estado: 'MS' },
];

export function getRandomBuyer(): LiveBuyer {
  return BRAZILIAN_BUYERS[Math.floor(Math.random() * BRAZILIAN_BUYERS.length)];
}
