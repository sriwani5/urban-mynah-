import React from 'react';
import { Search, ShoppingCart, User } from 'lucide-react';
import { useShopController } from '../../controllers/useShopController';
import { useAuthController } from '../../controllers/useAuthController';

export const HeaderView: React.FC = () => {
  const { 
    setIsAboutOpen, 
    setIsSearchOpen, 
    setIsCartOpen, 
    setIsProfileOpen, 
    cartItemCount 
  } = useShopController();
  const { user } = useAuthController();

  return (
    <div className="w-full bg-[#E5E5E5] text-[#1C1C1A] text-xs font-medium py-3 px-4 sm:px-8 border-b border-[#D4D4D4]">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left: About Us */}
        <button
          onClick={() => setIsAboutOpen(true)}
          className="tracking-widest uppercase hover:text-black font-semibold hover:underline transition-colors flex items-center gap-1"
        >
          ABOUT US
        </button>

        {/* Right Actions: Search, Cart, Profile */}
        <div className="flex items-center gap-5 sm:gap-7">
          
          {/* Search Button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-1.5 tracking-widest uppercase hover:text-black transition-colors group"
            title="Search products"
          >
            <Search className="w-3.5 h-3.5 text-[#333333] group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">SEARCH</span>
          </button>

          {/* Cart Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-1.5 tracking-widest uppercase hover:text-black transition-colors relative group"
            title="View Shopping Cart"
          >
            <ShoppingCart className="w-3.5 h-3.5 text-[#333333] group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">CART</span>
            {cartItemCount > 0 && (
              <span className="bg-[#1C1C1A] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartItemCount}
              </span>
            )}
          </button>

          {/* Profile Button */}
          <button
            onClick={() => setIsProfileOpen(true)}
            className="flex items-center gap-1.5 tracking-widest uppercase hover:text-black transition-colors group"
            title="User Profile & Account"
          >
            <User className="w-3.5 h-3.5 text-[#333333] group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">
              {user ? user.name.split(' ')[0] : 'PROFILE'}
            </span>
            {user && user.role !== 'USER' && (
              <span className="bg-[#FDE7B8] text-[#1C1C1A] text-[9px] px-1.5 py-0.5 rounded-full font-bold">
                {user.role}
              </span>
            )}
          </button>

        </div>
      </div>
    </div>
  );
};
