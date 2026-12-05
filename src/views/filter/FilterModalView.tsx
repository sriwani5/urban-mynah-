import React from 'react';
import { X, Check } from 'lucide-react';
import { useShopController } from '../../controllers/useShopController';
import { CATEGORIES, CategoryType, BadgeType } from '../../models/productModel';

export const FilterModalView: React.FC = () => {
  const { 
    isFilterOpen, 
    setIsFilterOpen, 
    filterOptions, 
    setFilterOptions, 
    resetFilters 
  } = useShopController();

  if (!isFilterOpen) return null;

  const badges: (BadgeType | 'ALL')[] = ['ALL', 'Bestseller', 'Latest release', 'Most liked'];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="w-full max-w-lg bg-white shadow-2xl rounded-xs overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#E0E0E0] bg-[#EFEFEF] flex items-center justify-between">
          <span className="text-xs font-bold tracking-super text-black uppercase">
            FILTER CREATIONS
          </span>
          <button
            onClick={() => setIsFilterOpen(false)}
            className="p-1 rounded-full hover:bg-gray-300 text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          
          {/* Category Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-black block">
              Category
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilterOptions(prev => ({ ...prev, category: 'ALL' }))}
                className={`px-3 py-1.5 rounded-xs text-xs font-semibold uppercase tracking-wider transition-colors ${
                  filterOptions.category === 'ALL'
                    ? 'bg-[#FDE7B8] text-black font-bold'
                    : 'bg-[#F5F5F5] text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Categories
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterOptions(prev => ({ ...prev, category: cat }))}
                  className={`px-3 py-1.5 rounded-xs text-xs font-semibold uppercase tracking-wider transition-colors ${
                    filterOptions.category === cat
                      ? 'bg-[#FDE7B8] text-black font-bold'
                      : 'bg-[#F5F5F5] text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-black">
              <span>Max Price</span>
              <span>₹ {filterOptions.maxPrice}</span>
            </div>
            <input
              type="range"
              min={300}
              max={2000}
              step={50}
              value={filterOptions.maxPrice}
              onChange={(e) => setFilterOptions(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
              className="w-full accent-[#E69500] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-mono">
              <span>₹300</span>
              <span>₹2,000+</span>
            </div>
          </div>

          {/* Badges / Highlights */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-black block">
              Collection Tag
            </label>
            <div className="flex flex-wrap gap-2">
              {badges.map((b) => (
                <button
                  key={b || 'none'}
                  onClick={() => setFilterOptions(prev => ({ ...prev, selectedBadge: b }))}
                  className={`px-3 py-1.5 rounded-xs text-xs font-semibold uppercase tracking-wider transition-colors ${
                    filterOptions.selectedBadge === b
                      ? 'bg-[#FDE7B8] text-black font-bold'
                      : 'bg-[#F5F5F5] text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          {/* In Stock Only Toggle */}
          <div className="pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-gray-800 uppercase tracking-wider">
              <input
                type="checkbox"
                checked={filterOptions.inStockOnly}
                onChange={(e) => setFilterOptions(prev => ({ ...prev, inStockOnly: e.target.checked }))}
                className="w-4 h-4 accent-amber-500 rounded-xs"
              />
              <span>In-Stock Pieces Only</span>
            </label>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="p-4 bg-[#F9F9F9] border-t border-[#EAEAEA] flex items-center justify-between gap-3">
          <button
            onClick={resetFilters}
            className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-600 hover:text-black"
          >
            Reset All
          </button>

          <button
            onClick={() => setIsFilterOpen(false)}
            className="px-6 py-2.5 rounded-xs bg-[#FDE7B8] hover:bg-[#FCD79B] text-black text-xs font-bold tracking-super uppercase shadow-2xs"
          >
            Apply Filters
          </button>
        </div>

      </div>
    </div>
  );
};
