import React from 'react';
import { CATEGORIES, CategoryType, formatCategoryLabel } from '../../models/productModel';
import { useShopController } from '../../controllers/useShopController';

export const BrandNavView: React.FC = () => {
  const { activeCategory, setActiveCategory, setSearchQuery } = useShopController();

  const handleSelectCategory = (cat: CategoryType) => {
    setActiveCategory(cat);
    setSearchQuery('');
    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-white pt-6 pb-4 px-4 border-b border-[#EBEBEB]">
      <div className="max-w-7xl mx-auto flex flex-col items-center">

        <div
          onClick={() => {
            setActiveCategory('WALL HANGING');
            setSearchQuery('');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="cursor-pointer flex flex-col items-center mb-6 group select-none"
        >

          <div className="flex items-center gap-2">
            <img
              src="/assets/canva/logo.png"
              alt="Urban Mynah Logo"
              className="h-10 sm:h-12 object-contain"
              onError={(e) => {

                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>
        </div>

        <nav
          aria-label="Product Categories"
          className="w-full flex items-center justify-start sm:justify-center gap-2 sm:gap-6 overflow-x-auto no-scrollbar py-2 text-xs font-semibold tracking-widest uppercase"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => handleSelectCategory(cat)}
                className={`px-4 sm:px-6 py-2 rounded-xs whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'bg-[#FDE7B8] text-black font-bold shadow-2xs'
                    : 'text-[#333333] hover:text-black hover:bg-[#F7F7F7]'
                }`}
              >
                {formatCategoryLabel(cat)}
              </button>
            );
          })}
        </nav>

      </div>
    </div>
  );
};
