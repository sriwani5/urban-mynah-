import React from 'react';
import { useShopController } from '../../controllers/useShopController';

export const HeroFeaturedView: React.FC = () => {
  const { allProducts, openProductDetail } = useShopController();

  // Find the featured pieces
  const houseHanging = allProducts.find(p => p.id === 'wh-1') || allProducts[0];
  const windowHanging = allProducts.find(p => p.id === 'wh-2') || allProducts[1];

  return (
    <section className="w-full bg-[#FAF9F7] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[420px] sm:min-h-[500px]">
          
          {/* Left Hero: House-shaped Sacred Dreamcatcher */}
          <div 
            onClick={() => openProductDetail(houseHanging)}
            className="md:col-span-5 relative group cursor-pointer overflow-hidden border-b md:border-b-0 md:border-r border-[#EBEBEB] bg-[#2E362C]"
          >
            <img 
              src="/assets/canva/hero_wall_hanging.jpg" 
              alt="House Shaped Wall Hanging" 
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-xs px-3.5 py-1.5 rounded-xs text-[11px] font-semibold tracking-wider text-black">
              EXPLORE HOUSE HANGING • ₹{houseHanging.price}
            </div>
          </div>

          {/* Right Hero: Purple Window Framed Hanging with Miniature Books & Bottles */}
          <div 
            onClick={() => openProductDetail(windowHanging)}
            className="md:col-span-7 relative group cursor-pointer overflow-hidden bg-[#ECE4DB]"
          >
            <img 
              src="/assets/canva/hero_window_hanging.jpg" 
              alt="Window Framed Wall Hanging" 
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/5 group-hover:bg-black/15 transition-colors" />
            <div className="absolute bottom-4 right-4 bg-[#FDE7B8] px-4 py-2 rounded-xs text-xs font-bold tracking-wider text-black shadow-sm">
              VIEW WINDOW HANGING • ₹{windowHanging.price}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
