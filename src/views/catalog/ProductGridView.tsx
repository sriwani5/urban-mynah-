import React, { useState } from 'react';
import { ProductCardView } from './ProductCardView';
import { useShopController } from '../../controllers/useShopController';

export const ProductGridView: React.FC = () => {
  const { filteredProducts, resetFilters, activeCategory } = useShopController();
  const [visibleCount, setVisibleCount] = useState(6);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const handleViewMore = () => {
    setVisibleCount((prev) => prev + 3);
  };

  if (filteredProducts.length === 0) {
    return (
      <div className="w-full py-16 px-4 text-center bg-[#FAF9F7]">
        <div className="max-w-md mx-auto space-y-3">
          <p className="text-sm text-gray-500 font-semibold tracking-wider uppercase">
            No pieces found matching your current filter.
          </p>
          <button
            onClick={resetFilters}
            className="px-5 py-2 rounded-xs bg-[#FDE7B8] text-black text-xs font-bold tracking-widest uppercase hover:bg-[#FCD79B] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="w-full bg-[#FAF9F7] py-8 sm:py-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* 3-Column Product Grid matching Canva Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayedProducts.map((product) => (
            <ProductCardView key={product.id} product={product} />
          ))}
        </div>

        {/* View More Button (Canva Slide 9) */}
        {hasMore && (
          <div className="flex justify-center pt-4 pb-2">
            <button
              onClick={handleViewMore}
              className="px-8 py-2.5 rounded-xs bg-[#FDE7B8] hover:bg-[#FCD79B] text-black text-xs font-bold tracking-super uppercase shadow-2xs transition-all hover:scale-105 active:scale-95"
            >
              VIEW MORE
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
