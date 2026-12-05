import React from 'react';
import { X, Search, ShoppingCart, User } from 'lucide-react';
import { useShopController } from '../../controllers/useShopController';

export const AboutUsModalView: React.FC = () => {
  const { 
    isAboutOpen, 
    setIsAboutOpen, 
    setIsSearchOpen, 
    setIsCartOpen, 
    setIsProfileOpen, 
    cartItemCount 
  } = useShopController();

  if (!isAboutOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div 
        className="relative w-full max-w-4xl bg-white shadow-2xl rounded-xs overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Header Strip matching Canva Slide 6 */}
        <div className="w-full bg-[#EFEFEF] py-3 px-4 sm:px-8 border-b border-[#E0E0E0] flex items-center justify-between text-xs font-semibold tracking-widest text-[#1C1C1A]">
          <span className="uppercase font-bold">ABOUT US</span>
          
          <div className="flex items-center gap-5 sm:gap-7">
            <button 
              onClick={() => {
                setIsAboutOpen(false);
                setIsSearchOpen(true);
              }}
              className="flex items-center gap-1 hover:text-black"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">SEARCH</span>
            </button>

            <button 
              onClick={() => {
                setIsAboutOpen(false);
                setIsCartOpen(true);
              }}
              className="flex items-center gap-1 hover:text-black relative"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">CART</span>
              {cartItemCount > 0 && (
                <span className="bg-[#1C1C1A] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartItemCount}
                </span>
              )}
            </button>

            <button 
              onClick={() => {
                setIsAboutOpen(false);
                setIsProfileOpen(true);
              }}
              className="flex items-center gap-1 hover:text-black"
            >
              <User className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">PROFILE</span>
            </button>

            <button 
              onClick={() => setIsAboutOpen(false)}
              className="p-1 rounded-full hover:bg-gray-300 text-black transition-colors"
              title="Close About Us"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Area with Lined Note Paper matching Canva Slide 6 */}
        <div className="p-6 sm:p-12 bg-[#F9F9F9] flex flex-col items-center justify-center min-h-[480px]">
          
          {/* Lined Note Paper Card */}
          <div className="relative max-w-xl w-full bg-[#FAF9F5] p-6 sm:p-10 rounded-xs shadow-md border border-[#E8E4DA] relative overflow-hidden">
            
            {/* Left spiral / binder edge accent */}
            <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-gray-200 to-transparent" />

            <div className="font-mono text-xs sm:text-sm text-[#2B2B28] leading-[2.2] tracking-wider uppercase space-y-4">
              <p>
                HELLO, I'M SRIWANI CHOUDHARY, FOUNDER OF URBAN MYNAH. I'M A NIFT GRADUATE, AND THIS HOMEGROWN BUSINESS GREW OUT OF MY CHILDHOOD INTERESTS AND MY WISH TO BUILD SOMETHING OF MY OWN.
              </p>
              
              <p>
                THROUGH URBAN MYNAH, I CREATE HANDCRAFTED DÉCOR, INCLUDING WALL HANGINGS, CANVAS PAINTINGS, AND JEWELLERY MADE FROM NATURAL FIBRES.
              </p>
              
              <p>
                I HOPE EACH PIECE FINDS A HOME AND BRINGS A SMILE TO THE PERSON WHO OWNS IT. THANK YOU FOR BEING HERE AND LETTING ME SHARE MY WORK WITH YOU.
              </p>

              <div className="pt-4 text-right font-bold text-black tracking-widest">
                — SRIWANI CHOUDHARY
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
