import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { useShopController } from '../../controllers/useShopController';
import { createOrderApi } from '../../services/api';

export const CartDrawerView: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal,
    cartItemCount,
    clearCart,
    showToast
  } = useShopController();

  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  if (!isCartOpen) return null;

  const handleOnlineCheckout = async () => {
    setCheckoutSuccess(true);
    const orderItems = cart
      .filter(item => item && item.product)
      .map(item => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity
      }));
    await createOrderApi(orderItems, 'UPI');
    setTimeout(() => {
      clearCart();
      setCheckoutSuccess(false);
      setIsCartOpen(false);
      showToast('Order placed successfully! Confirmation sent to your WhatsApp.');
    }, 2500);
  };

  const whatsappMessage = encodeURIComponent(
    `Namaste Sriwani! I would like to place an order from Urban Mynah:\n\n` +
    cart.filter(item => item && item.product).map((item, idx) => `${idx + 1}. ${item.product.name} (Qty: ${item.quantity}, Price: ₹${item.product.price * item.quantity})`).join('\n') +
    `\n\nTotal Payable: ₹${cartTotal}\nPlease confirm availability and payment details.`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs flex justify-end">
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="p-4 sm:p-5 border-b border-[#E0E0E0] bg-[#EFEFEF] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-black" />
            <span className="text-xs font-bold tracking-super text-black uppercase">
              YOUR CART ({cartItemCount})
            </span>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1 rounded-full hover:bg-gray-200 text-black transition-colors"
            title="Close Cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {checkoutSuccess ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-2xl">
                ✓
              </div>
              <h3 className="text-base font-bold text-black uppercase tracking-wider">
                Processing Secure Payment
              </h3>
              <p className="text-xs text-gray-500">
                Confirming with UPI / G-Pay Gateway...
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 text-gray-400 space-y-3">
              <ShoppingBag className="w-12 h-12 text-gray-300 stroke-1" />
              <p className="text-xs uppercase tracking-widest font-bold text-gray-600">
                Your cart is currently empty
              </p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="px-5 py-2 rounded-xs bg-[#FDE7B8] text-black text-xs font-bold tracking-widest uppercase hover:bg-[#FCD79B]"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            cart.filter(item => item && item.product).map((item) => (
              <div
                key={item.product.id}
                className="flex items-start gap-3 p-3 bg-[#F9F9F9] border border-[#E5E5E5] rounded-xs"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 object-cover rounded-xs border border-gray-200 flex-shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold uppercase tracking-wide text-black truncate">
                    {item.product.name}
                  </h4>
                  <div className="text-xs font-bold text-[#222222] mt-0.5">
                    ₹ {item.product.price}
                  </div>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.product.id, -1)}
                      className="w-6 h-6 rounded-xs bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-black"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-bold w-5 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.product.id, 1)}
                      className="w-6 h-6 rounded-xs bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-black"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="text-gray-400 hover:text-red-500 p-1"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && !checkoutSuccess && (
          <div className="p-4 sm:p-5 border-t border-[#E0E0E0] bg-[#FAF9F7] space-y-3">

            <div className="flex items-center justify-between text-xs font-bold tracking-widest uppercase">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-base text-black font-serif">₹ {cartTotal}</span>
            </div>

            <p className="text-[10px] text-gray-500 text-center">
              Taxes calculated at checkout • Studio packaging included
            </p>

            <button
              onClick={handleOnlineCheckout}
              className="w-full py-3 px-4 rounded-xs bg-[#FDE7B8] hover:bg-[#FCD79B] text-black text-xs font-bold tracking-super uppercase transition-all shadow-2xs flex items-center justify-center gap-2"
            >
              <span>PROCEED TO CHECKOUT (UPI / G-PAY)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={`https://wa.me/917019061213?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xs bg-[#E5E5E5] hover:bg-[#D5D5D5] text-black text-[11px] font-bold tracking-wider uppercase transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>OR ORDER DIRECTLY VIA WHATSAPP</span>
            </a>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-500 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>100% Secure Checkout • Direct Artisan Sriwani Helpline</span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
