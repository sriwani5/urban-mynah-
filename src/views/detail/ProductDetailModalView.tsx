import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Heart, Search, ShoppingCart, User, MessageCircle } from 'lucide-react';
import { useShopController } from '../../controllers/useShopController';

export const ProductDetailModalView: React.FC = () => {
  const { 
    selectedProduct, 
    closeProductDetail, 
    detailImageIndex, 
    nextDetailImage, 
    prevDetailImage, 
    addToCart, 
    toggleWishlist, 
    isWishlisted,
    setIsSearchOpen,
    setIsCartOpen,
    setIsProfileOpen,
    openCustomisation,
    cartItemCount,
    showToast
  } = useShopController();

  const [showReviewsDropdown, setShowReviewsDropdown] = useState(false);

  if (!selectedProduct) return null;

  const wishlisted = isWishlisted(selectedProduct.id);
  const currentImage = selectedProduct.gallery[detailImageIndex] || selectedProduct.image;

  const handleBuyNow = () => {
    addToCart(selectedProduct, 1);
    closeProductDetail();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div 
        className="relative w-full max-w-5xl bg-white shadow-2xl rounded-xs overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Header Strip matching Canva Slide 8 */}
        <div className="w-full bg-[#EFEFEF] py-3 px-4 sm:px-8 border-b border-[#E0E0E0] flex items-center justify-between text-xs font-semibold tracking-widest text-[#1C1C1A]">
          <span className="uppercase">{selectedProduct.category}</span>
          
          <div className="flex items-center gap-5 sm:gap-7">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-1 hover:text-black"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">SEARCH</span>
            </button>

            <button 
              onClick={() => setIsCartOpen(true)}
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
              onClick={() => setIsProfileOpen(true)}
              className="flex items-center gap-1 hover:text-black"
            >
              <User className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">PROFILE</span>
            </button>

            <button 
              onClick={closeProductDetail}
              className="p-1 rounded-full hover:bg-gray-300 text-black transition-colors"
              title="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Content: Two Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 p-4 sm:p-8">
          
          {/* Left Column: Image with Carousel Arrows `<` and `>` */}
          <div className="md:col-span-6 flex flex-col items-center">
            <div className="relative w-full aspect-[4/5] bg-[#F9F9F9] rounded-xs overflow-hidden border border-[#E5E5E5] flex items-center justify-center">
              
              {/* Left Carousel Arrow */}
              {selectedProduct.gallery.length > 1 && (
                <button
                  onClick={prevDetailImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-black flex items-center justify-center shadow-md hover:scale-110 transition-all"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              {/* Main Photo - Full uncropped display with crisp rendering */}
              <img 
                src={currentImage} 
                alt={selectedProduct.name} 
                className="w-full h-full object-contain p-2 transition-all duration-300 will-change-transform"
                decoding="async"
              />

              {/* Right Carousel Arrow */}
              {selectedProduct.gallery.length > 1 && (
                <button
                  onClick={nextDetailImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-black flex items-center justify-center shadow-md hover:scale-110 transition-all"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Thumbnail dots */}
            {selectedProduct.gallery.length > 1 && (
              <div className="flex items-center gap-2 mt-3">
                {selectedProduct.gallery.map((_, idx) => (
                  <span 
                    key={idx} 
                    className={`w-2 h-2 rounded-full transition-all ${
                      idx === detailImageIndex ? 'bg-black w-4' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Information & Actions matching Canva Slide 8 */}
          <div className="md:col-span-6 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              
              {/* Title & Wishlist */}
              <div className="bg-[#EBEBEB] p-4 sm:p-5 rounded-xs flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-base sm:text-lg font-bold tracking-super text-[#111111] uppercase">
                    {selectedProduct.name}
                  </h1>
                  {selectedProduct.subtitle && (
                    <p className="text-xs text-[#555555] font-serif italic mt-1">
                      {selectedProduct.subtitle}
                    </p>
                  )}
                  
                  {/* Reviews Pill Button */}
                  <div className="mt-3 relative">
                    <button
                      onClick={() => setShowReviewsDropdown(!showReviewsDropdown)}
                      className="px-4 py-1 rounded-xs bg-[#FDE7B8] hover:bg-[#FCD79B] text-[11px] font-bold tracking-wider text-black transition-colors"
                    >
                      Reviews ★ {selectedProduct.rating} ({selectedProduct.reviewsCount})
                    </button>

                    {showReviewsDropdown && (
                      <div className="absolute left-0 top-full mt-2 w-72 bg-white border border-[#E0E0E0] shadow-xl rounded-xs p-3 z-30 text-xs space-y-2">
                        <div className="font-bold border-b pb-1 text-gray-800">Customer Feedback</div>
                        <p className="text-gray-600 italic">"The craftsmanship is exceptional! The miniature books look so authentic and the packaging was lovely." — Ananya R.</p>
                        <p className="text-gray-600 italic">"Received in perfect condition. Truly looks like a collector piece on my wall." — Rohan M.</p>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => toggleWishlist(selectedProduct.id)}
                  className="p-1.5 rounded-full hover:bg-gray-200 text-black transition-colors"
                  title="Save to wishlist"
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? 'fill-red-500 text-red-500' : 'text-black'}`} />
                </button>
              </div>

              {/* Dimensions */}
              <div className="text-xs font-bold tracking-widest text-[#222222] uppercase">
                DIMENSIONS - {selectedProduct.dimensions}
              </div>

              {/* Materials */}
              <div className="text-xs text-[#444444] leading-relaxed">
                <strong className="text-black uppercase tracking-wider">Materials — </strong>
                {selectedProduct.materials}
              </div>

              {/* Price */}
              <div className="pt-2 text-2xl sm:text-3xl font-serif font-bold text-[#111111]">
                ₹ {selectedProduct.price}
              </div>

            </div>

            {/* Action Buttons matching Canva Slide 8 */}
            <div className="space-y-3 pt-4 border-t border-[#EEEEEE]">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => addToCart(selectedProduct, 1)}
                  className="py-3 px-4 rounded-xs bg-[#E3E3E3] hover:bg-[#D5D5D5] text-black text-xs font-bold tracking-super uppercase transition-colors"
                >
                  ADD TO CART
                </button>

                <button
                  onClick={handleBuyNow}
                  className="py-3 px-4 rounded-xs bg-[#FDE7B8] hover:bg-[#FCD79B] text-black text-xs font-bold tracking-super uppercase transition-colors shadow-2xs"
                >
                  BUY NOW
                </button>
              </div>

              {/* Customisation Button */}
              <button
                onClick={() => openCustomisation(selectedProduct)}
                className="w-full py-3 px-4 rounded-xs bg-[#FDE7B8] hover:bg-[#FCD79B] text-black text-xs font-bold tracking-super uppercase transition-colors shadow-2xs"
              >
                COSTUMISATION
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
