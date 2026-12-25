import React, { useEffect, useRef } from 'react';
import { X, Search, ArrowRight } from 'lucide-react';
import { useShopController } from '../../controllers/useShopController';
import { formatCategoryLabel } from '../../models/productModel';

export const SearchModalView: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    searchQuery,
    setSearchQuery,
    filteredProducts,
    openProductDetail,
    setActiveCategory
  } = useShopController();

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSearchOpen) return;

    setTimeout(() => inputRef.current?.focus(), 100);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24">
      <div
        className="w-full max-w-2xl bg-white shadow-2xl rounded-xs overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="p-4 sm:p-5 border-b border-[#E0E0E0] bg-[#EFEFEF] flex items-center gap-3">
          <Search className="w-5 h-5 text-gray-500 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search wall hangings, paintings, bookmarks, bangles..."
            className="flex-1 bg-transparent text-sm sm:text-base font-medium text-black focus:outline-hidden placeholder:text-gray-400"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs text-gray-500 hover:text-black font-semibold"
            >
              CLEAR
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close Search"
            className="p-1 rounded-full hover:bg-gray-300 text-black ml-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-3 bg-white border-b border-[#F0F0F0] flex items-center gap-2 overflow-x-auto no-scrollbar text-[11px] font-bold tracking-wider uppercase text-gray-600">
          <span className="text-gray-400">QUICK:</span>
          {['WALL HANGING', 'CANVAS PAINTING', 'ACCESORIES', 'BOOKMARKS'].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat as any);
                setSearchQuery('');
                setIsSearchOpen(false);
              }}
              className="px-2.5 py-1 rounded-xs bg-[#F7F7F7] hover:bg-[#FDE7B8] hover:text-black whitespace-nowrap transition-colors"
            >
              {formatCategoryLabel(cat)}
            </button>
          ))}
        </div>

        <div className="max-h-96 overflow-y-auto p-4 divide-y divide-gray-100">
          {filteredProducts.length === 0 ? (
            <div className="py-8 text-center text-xs text-gray-400 uppercase tracking-widest">
              No matching pieces found for "{searchQuery}".
            </div>
          ) : (
            filteredProducts.slice(0, 5).map((p) => (
              <div
                key={p.id}
                onClick={() => {
                  setIsSearchOpen(false);
                  openProductDetail(p);
                }}
                className="py-3 flex items-center justify-between gap-3 hover:bg-[#F9F9F9] px-2 rounded-xs cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-12 h-12 object-cover rounded-xs border border-gray-200"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-black uppercase tracking-wider group-hover:underline">
                      {p.name}
                    </h4>
                    <p className="text-[11px] text-gray-500 line-clamp-1">
                      {p.category} • {p.materials.slice(0, 40)}...
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-bold text-black whitespace-nowrap">
                  <span>₹ {p.price}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-3 bg-[#FAF9F7] border-t border-[#EAEAEA] text-center text-[10px] text-gray-400 font-mono">
          Press ESC to exit search
        </div>

      </div>
    </div>
  );
};
