import React from 'react';
import { ShopProvider, useShopController } from './controllers/useShopController';
import { AuthProvider } from './controllers/useAuthController';
import { HeaderView } from './views/header/HeaderView';
import { BrandNavView } from './views/header/BrandNavView';
import { HeroFeaturedView } from './views/home/HeroFeaturedView';
import { CategoryHeaderView } from './views/catalog/CategoryHeaderView';
import { ProductGridView } from './views/catalog/ProductGridView';
import { ProductDetailModalView } from './views/detail/ProductDetailModalView';
import { AboutUsModalView } from './views/about/AboutUsModalView';
import { CartDrawerView } from './views/cart/CartDrawerView';
import { SearchModalView } from './views/search/SearchModalView';
import { FilterModalView } from './views/filter/FilterModalView';
import { ProfileModalView } from './views/profile/ProfileModalView';
import { CustomisationModalView } from './views/customisation/CustomisationModalView';
import { FooterView } from './views/footer/FooterView';
import { MessageCircle } from 'lucide-react';

const ToastNotifier: React.FC = () => {
  const { toastMessage } = useShopController();
  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#1C1C1A] text-white px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider shadow-2xl border border-white/20 animate-in fade-in slide-in-from-bottom-4 duration-200">
      {toastMessage}
    </div>
  );
};

const WhatsAppFloatingButton: React.FC = () => {
  return (
    <a
      href="https://wa.me/917019061213?text=Namaste%20Sriwani!%20I%20am%20visiting%20Urban%20Mynah%20and%20would%20love%20some%20help%20choosing%20or%20ordering."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Direct WhatsApp Consultation with Artisan Sriwani"
      className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 ring-4 ring-[#25D366]/20"
      title="Chat with Artisan Sriwani on WhatsApp (+91 70190 61213)"
    >
      <MessageCircle className="w-6 h-6 fill-white" />
    </a>
  );
};

const MainContent: React.FC = () => {
  const { activeCategory, searchQuery } = useShopController();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* 1. Header Utility Bar */}
      <HeaderView />

      {/* 2. Brand Center & Category Navigation */}
      <BrandNavView />

      {/* 3. Hero Feature: Show on Wall Hanging home view when not actively searching */}
      {activeCategory === 'WALL HANGING' && !searchQuery.trim() && (
        <HeroFeaturedView />
      )}

      {/* 4. Category Header with SORT and FILTER */}
      <CategoryHeaderView />

      {/* 5. Main Product Catalog Grid */}
      <main className="flex-1">
        <ProductGridView />
      </main>

      {/* 6. Footer matching Canva Slide 9 */}
      <FooterView />

      {/* Modals & Overlays */}
      <ProductDetailModalView />
      <AboutUsModalView />
      <CartDrawerView />
      <SearchModalView />
      <FilterModalView />
      <ProfileModalView />
      <CustomisationModalView />

      {/* Floating Helpers */}
      <WhatsAppFloatingButton />
      <ToastNotifier />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <ShopProvider>
        <MainContent />
      </ShopProvider>
    </AuthProvider>
  );
}
