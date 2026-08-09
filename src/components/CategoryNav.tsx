import React from 'react';
import { 
  Grid, 
  Smartphone, 
  Shirt, 
  Home as HomeIcon, 
  Sparkles, 
  Gamepad2, 
  Dumbbell, 
  Tv, 
  Headphones,
  ShoppingBag
} from 'lucide-react';

interface CategoryNavProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export const CATEGORIES = [
  { name: 'Geral', icon: Grid, label: 'Tudo' },
  { name: 'Eletrônicos', icon: Headphones, label: 'Eletrônicos' },
  { name: 'Casa & Decoração', icon: HomeIcon, label: 'Casa & Decoração' },
  { name: 'Moda Masculina', icon: Shirt, label: 'Moda Masculina' },
  { name: 'Moda Feminina', icon: ShoppingBag, label: 'Moda Feminina' },
  { name: 'Beleza & Saúde', icon: Sparkles, label: 'Beleza & Saúde' },
  { name: 'Celulares & Acessórios', icon: Smartphone, label: 'Celulares' },
  { name: 'Games & Brinquedos', icon: Gamepad2, label: 'Games' },
  { name: 'Esporte & Lazer', icon: Dumbbell, label: 'Esportes' },
];

export const CategoryNav: React.FC<CategoryNavProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-2">
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EE4D2D]"></span>
            Categorias em Destaque
          </h3>
          <span className="text-xs text-gray-500">Selecione para filtrar</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-orange-200">
          {CATEGORIES.map((cat) => {
            const IconComponent = cat.icon;
            const isSelected = selectedCategory === cat.name;

            return (
              <button
                key={cat.name}
                onClick={() => onSelectCategory(cat.name)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs whitespace-nowrap transition cursor-pointer ${
                  isSelected
                    ? 'bg-[#EE4D2D] text-white font-bold shadow-md shadow-orange-500/20 scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-orange-50 hover:text-[#EE4D2D]'
                }`}
              >
                <IconComponent className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-[#EE4D2D]'}`} />
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
