import React, { useState } from 'react';
import { Instagram, Mail, Phone, Check } from 'lucide-react';
import { useShopController } from '../../controllers/useShopController';

export const FooterView: React.FC = () => {
  const { showToast } = useShopController();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address.');
      return;
    }
    setSubscribed(true);
    showToast('Subscribed to Urban Mynah Studio drops!');
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="w-full bg-[#D8D8D8] text-[#1C1C1A] py-12 sm:py-16 px-4 sm:px-8 border-t border-[#C7C7C7]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 items-start">
          
          {/* Left Column: UM Monogram & White Card matching Canva Slide 9 */}
          <div className="md:col-span-6 space-y-4">
            
            {/* Bird & UM Logo */}
            <div className="flex items-center gap-2">
              <img 
                src="/assets/canva/footer_um_logo.png" 
                alt="Urban Mynah UM Logo"
                className="h-10 object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <span className="font-bold text-xl tracking-super uppercase font-serif text-black">
                URBAN MYNAH
              </span>
            </div>

            {/* White Info Card Container matching Canva Design */}
            <div className="bg-white p-5 sm:p-6 rounded-xs shadow-xs border border-[#CCCCCC] max-w-md space-y-3">
              <p className="text-xs text-[#333333] leading-relaxed">
                Founded by Sriwani and team, creating thoughtful handmade pieces for your spaces.
              </p>

              <div className="pt-2 border-t border-[#EEEEEE] space-y-2 text-xs text-[#222222]">
                
                {/* Instagram */}
                <a 
                  href="https://www.instagram.com/urbanmynah/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between hover:text-black group"
                >
                  <span className="font-medium">Instagram: @urbanmynah</span>
                  <Instagram className="w-4 h-4 text-gray-500 group-hover:text-black transition-colors" />
                </a>

                {/* Email */}
                <a 
                  href="mailto:urbanmynah1805@gmail.com"
                  className="flex items-center justify-between hover:text-black group"
                >
                  <span className="font-medium">Email: urbanmynah1805@gmail.com</span>
                  <Mail className="w-4 h-4 text-gray-500 group-hover:text-black transition-colors" />
                </a>

                {/* WhatsApp */}
                <a 
                  href="https://wa.me/917019061213" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between hover:text-[#128C7E] group"
                >
                  <span className="font-medium">WhatsApp: +91 70190 61213</span>
                  <Phone className="w-4 h-4 text-[#25D366] group-hover:scale-110 transition-transform" />
                </a>

              </div>
            </div>

          </div>

          {/* Right Column: STAY CONNECTED WITH URBAN MYNAH Newsletter */}
          <div className="md:col-span-6 space-y-4">
            
            <h3 className="text-xs sm:text-sm font-bold tracking-super text-black uppercase">
              STAY CONNECTED WITH URBAN MYNAH
            </h3>

            <p className="text-xs text-[#333333] leading-relaxed max-w-md">
              Get updates about new products, launches, and special offers by email.
            </p>

            {/* Newsletter Subscription Form */}
            <form onSubmit={handleSubscribe} className="space-y-3 max-w-md pt-2">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                
                <div className="flex-1 flex items-center bg-[#EAEAEA] border border-[#CCCCCC] rounded-xs px-3 py-2">
                  <span className="text-xs font-bold text-gray-500 tracking-wider uppercase mr-2 whitespace-nowrap">
                    E-MAIL
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full bg-transparent text-xs text-black placeholder:text-gray-400 focus:outline-hidden"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={subscribed}
                  className="px-6 py-2.5 rounded-xs bg-[#FDE7B8] hover:bg-[#FCD79B] text-black text-xs font-bold tracking-super uppercase transition-all shadow-2xs whitespace-nowrap active:scale-95 flex items-center justify-center gap-1.5"
                >
                  {subscribed ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-black" />
                      <span>SUBSCRIBED</span>
                    </>
                  ) : (
                    <span>SUBSCRIBE</span>
                  )}
                </button>

              </div>
            </form>

            <div className="pt-6 text-[10px] text-gray-500">
              © {new Date().getFullYear()} Urban Mynah Studio • Handcrafted in India. All rights reserved.
            </div>

          </div>

        </div>
      </div>
    </footer>
  );
};
