import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownUp, SlidersHorizontal, Check } from 'lucide-react';
import { useShopController } from '../../controllers/useShopController';
import { SortOption, formatCategoryLabel } from '../../models/productModel';

export const CategoryHeaderView: React.FC = () => {
  const {
    activeCategory,
    sortOption,
    setSortOption,
    setIsFilterOpen,
    filterOptions,
    searchQuery
  } = useShopController();

  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);
  const sortDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isSortDropdownOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        sortDropdownRef.current &&
        !sortDropdownRef.current.contains(e.target as Node)
      ) {
        setIsSortDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSortDropdownOpen]);

  const sortOptionsList: { label: string; value: SortOption }[] = [
    { label: 'Featured / Default', value: 'DEFAULT' },
    { label: 'Price: Low to High', value: 'PRICE_LOW_HIGH' },
    { label: 'Price: High to Low', value: 'PRICE_HIGH_LOW' },
    { label: 'Customer Rating (High to Low)', value: 'RATING' },
    { label: 'Product Name (A to Z)', value: 'NAME_A_Z' },
  ];

  const getDisplayName = () => {
    if (searchQuery.trim()) {
      return `SEARCH RESULTS FOR "${searchQuery.toUpperCase()}"`;
    }
    if (activeCategory === 'WALL HANGING') return 'WALL HANGINGS';
    return formatCategoryLabel(activeCategory);
  };

  const hasActiveFilters =
    filterOptions.category !== 'ALL' ||
    filterOptions.minPrice > 0 ||
    filterOptions.maxPrice < 2000 ||
    filterOptions.inStockOnly ||
    filterOptions.selectedBadge !== 'ALL';

  return (
    <div className="w-full bg-white pt-10 pb-6 px-4 sm:px-8 border-b border-[#F0F0F0] relative z-20">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        <h2 className="text-sm sm:text-base font-bold text-[#1C1C1A] tracking-super uppercase">
          {getDisplayName()}
        </h2>

        <div className="flex items-center gap-6 text-xs font-semibold text-[#1C1C1A] tracking-wider uppercase">

          <div ref={sortDropdownRef} className="relative">
            <button
              onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
              className="flex items-center gap-1.5 hover:text-black py-1 transition-colors"
            >
              <ArrowDownUp className="w-3.5 h-3.5 text-[#333333]" />
              <span>SORT</span>
            </button>

            {isSortDropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-[#E0E0E0] shadow-xl rounded-md py-1.5 z-40">
                  <div className="px-3 py-1.5 text-[10px] text-gray-400 font-bold tracking-widest border-b border-gray-100 uppercase">
                    Sort Products By
                  </div>
                  {sortOptionsList.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        setSortOption(opt.value);
                        setIsSortDropdownOpen(false);
                      }}
                      className="w-full px-3 py-2 text-left text-xs text-[#222222] hover:bg-[#FDE7B8]/40 flex items-center justify-between"
                    >
                      <span className={sortOption === opt.value ? 'font-bold' : 'font-normal'}>
                        {opt.label}
                      </span>
                      {sortOption === opt.value && <Check className="w-3.5 h-3.5 text-black" />}
                    </button>
                  ))}
                </div>
            )}
          </div>

          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-1.5 hover:text-black py-1 transition-colors relative"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#333333]" />
            <span>FILTER</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-amber-500 absolute -top-0.5 -right-1" />
            )}
          </button>

        </div>

      </div>
    </div>
  );
};
