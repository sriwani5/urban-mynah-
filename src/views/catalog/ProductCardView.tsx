import React from 'react';
import { Heart } from 'lucide-react';
import { Product } from '../../models/productModel';
import { useShopController } from '../../controllers/useShopController';

interface ProductCardProps {
  product: Product;
}

export const ProductCardView: React.FC<ProductCardProps> = ({ product }) => {
  const { openProductDetail, toggleWishlist, isWishlisted } = useShopController();
  const wishlisted = isWishlisted(product.id);

  return (
    <div 
      onClick={() => openProductDetail(product)}
      className="group flex flex-col bg-white border border-[#E0E0E0] rounded-xs overflow-hidden cursor-pointer shadow-xs hover:shadow-md transition-all duration-300"
    >
      {/* Top Image Showcase - 4:3 Aspect Ratio matching Canva slide proportions */}
      <div className="relative w-full aspect-[4/3] bg-[#F9F9F9] overflow-hidden flex items-center justify-center">
        
        {/* Top-Left Tag Ribbon matching Canva Design */}
        {product.tag && (
          <div className="absolute top-2.5 left-2.5 z-10">
            <span className="font-handwriting text-sm font-bold text-[#E69500] bg-white/95 backdrop-blur-xs px-3 py-0.5 rounded-full shadow-xs tracking-wide">
              {product.tag}
            </span>
          </div>
        )}

        {/* Top-Right Wishlist Heart */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center transition-all hover:scale-110 shadow-xs"
          title={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart 
            className={`w-4 h-4 transition-colors ${
              wishlisted ? 'fill-red-500 text-red-500' : 'text-black'
            }`} 
          />
        </button>

        {/* Product Photo - High clarity rendering with smooth hover zoom */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 will-change-transform"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Bottom Grey Info Container matching Canva Grey `#D9D9D9` */}
      <div className="p-4 bg-[#D9D9D9] flex flex-col justify-between flex-1 border-t border-[#CECECE]">
        
        {/* Title & Price Header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="text-xs sm:text-sm font-bold tracking-widest text-[#111111] uppercase leading-snug">
              {product.name}
            </h3>
            <div className="flex items-center gap-1 text-[11px] text-[#333333] font-semibold mt-0.5">
              <span>★</span>
              <span>{product.rating}</span>
            </div>
          </div>
          
          <div className="text-sm sm:text-base font-bold text-[#111111] whitespace-nowrap">
            ₹ {product.price}
          </div>
        </div>

        {/* Brief Product Description */}
        <p className="text-[11px] sm:text-xs text-[#444444] leading-relaxed line-clamp-2">
          {product.description}
        </p>

      </div>
    </div>
  );
};
