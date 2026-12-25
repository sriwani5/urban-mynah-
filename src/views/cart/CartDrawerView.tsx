import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { useShopController } from '../../controllers/useShopController';
import { useAuthController } from '../../controllers/useAuthController';
import { createOrderApi } from '../../services/api';

type DrawerStep = 'cart' | 'checkout' | 'confirmed';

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
    showToast,
  } = useShopController();

  const { user } = useAuthController();

  const [step, setStep] = useState<DrawerStep>('cart');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'COD'>('UPI');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    total: number;
    paymentMethod: string;
    name: string;
    address: string;
  } | null>(null);

  if (!isCartOpen) return null;

  const openCheckoutForm = () => {
    if (user && !customerName) {
      setCustomerName(user.name);
    }
    setStep('checkout');
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
    }
    setIsCartOpen(false);
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const orderItems = cart
      .filter((item) => item && item.product)
      .map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
      }));

    const result = await createOrderApi(orderItems, paymentMethod, {
      name: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      pincode: pincode.trim(),
    });

    setIsSubmitting(false);

    if (!result.ok) {
      showToast('Could not place order. Please try again.');
      return;
    }

    const orderId =
      result.orderId || `UM-${Date.now().toString().slice(-6)}`;

    setConfirmedOrder({
      orderId,
      total: cartTotal,
      paymentMethod,
      name: customerName.trim(),
      address: `${address.trim()}, ${city.trim()} - ${pincode.trim()}`,
    });

    clearCart();
    setStep('confirmed');
    showToast(`Order ${orderId} confirmed!`);
  };

  const whatsappMessage = encodeURIComponent(
    `Namaste Sriwani! I would like to place an order from Urban Mynah:\n\n` +
      cart
        .filter((item) => item && item.product)
        .map(
          (item, idx) =>
            `${idx + 1}. ${item.product.name} (Qty: ${item.quantity}, Price: ₹${item.product.price * item.quantity})`
        )
        .join('\n') +
      `\n\nTotal Payable: ₹${cartTotal}\nPlease confirm availability and payment details.`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs flex justify-end">
      <div
        role="dialog"
        aria-label="Shopping Cart"
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-5 border-b border-[#E0E0E0] bg-[#EFEFEF] flex items-center justify-between">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Back to Cart"
                className="p-1 rounded-full hover:bg-gray-200 text-black transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <ShoppingBag className="w-4 h-4 text-black" />
            <span className="text-xs font-bold tracking-super text-black uppercase">
              {step === 'checkout'
                ? 'SHIPPING & CHECKOUT'
                : step === 'confirmed'
                ? 'ORDER CONFIRMED'
                : `YOUR CART (${cartItemCount})`}
            </span>
          </div>

          <button
            onClick={handleCloseDrawer}
            aria-label="Close Cart"
            className="p-1 rounded-full hover:bg-gray-200 text-black transition-colors"
            title="Close Cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-4 space-y-4">
              <CheckCircle2 className="w-14 h-14 text-emerald-600" />
              <div className="space-y-1">
                <h3 className="text-base font-bold text-black uppercase tracking-wider">
                  Thank You, {confirmedOrder.name}!
                </h3>
                <p className="text-xs text-gray-500">
                  Your handcrafted order has been received by Urban Mynah Studio.
                </p>
              </div>

              <div className="w-full p-4 bg-[#FAF9F7] border border-[#E5E5E5] rounded-xs text-left space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-500 uppercase tracking-wider text-[10px] font-bold">
                    Order ID
                  </span>
                  <span className="font-mono font-bold text-black">
                    {confirmedOrder.orderId}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 uppercase tracking-wider text-[10px] font-bold">
                    Payment
                  </span>
                  <span className="font-bold text-black">
                    {confirmedOrder.paymentMethod}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 uppercase tracking-wider text-[10px] font-bold">
                    Total Paid
                  </span>
                  <span className="font-bold text-black">
                    ₹ {confirmedOrder.total}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#E5E5E5]">
                  <span className="text-gray-500 uppercase tracking-wider text-[10px] font-bold block mb-0.5">
                    Delivering To
                  </span>
                  <span className="text-[11px] text-gray-700">
                    {confirmedOrder.address}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseDrawer}
                className="w-full py-2.5 bg-[#1C1C1A] hover:bg-black text-white text-xs font-bold uppercase tracking-widest rounded-xs"
              >
                Continue Shopping
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form
              id="checkout-form"
              onSubmit={handlePlaceOrder}
              className="space-y-3"
            >
              <div className="p-3 bg-[#FAF9F7] border border-[#E5E5E5] rounded-xs flex items-center justify-between text-xs">
                <span className="font-bold uppercase tracking-wider text-gray-600">
                  Items ({cartItemCount})
                </span>
                <span className="font-bold text-black">₹ {cartTotal}</span>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Rohan Sharma"
                  className="w-full px-3 py-2 text-xs bg-[#F9F9F9] border border-[#DCDCDC] rounded-xs focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-1">
                  Phone / WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  minLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-3 py-2 text-xs bg-[#F9F9F9] border border-[#DCDCDC] rounded-xs focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-1">
                  Shipping Address
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Flat No., Street, Landmark"
                  className="w-full px-3 py-2 text-xs bg-[#F9F9F9] border border-[#DCDCDC] rounded-xs focus:outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Bengaluru"
                    className="w-full px-3 py-2 text-xs bg-[#F9F9F9] border border-[#DCDCDC] rounded-xs focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-1">
                    Pincode
                  </label>
                  <input
                    type="text"
                    required
                    minLength={6}
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="560001"
                    className="w-full px-3 py-2 text-xs bg-[#F9F9F9] border border-[#DCDCDC] rounded-xs focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-1">
                  Payment Method
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('UPI')}
                    className={`py-2 text-xs font-bold uppercase tracking-wider rounded-xs border ${
                      paymentMethod === 'UPI'
                        ? 'bg-[#FDE7B8] border-black text-black'
                        : 'bg-white border-[#DCDCDC] text-gray-600'
                    }`}
                  >
                    UPI / G-Pay
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('COD')}
                    className={`py-2 text-xs font-bold uppercase tracking-wider rounded-xs border ${
                      paymentMethod === 'COD'
                        ? 'bg-[#FDE7B8] border-black text-black'
                        : 'bg-white border-[#DCDCDC] text-gray-600'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                </div>
              </div>
            </form>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 text-gray-400 space-y-3">
              <ShoppingBag className="w-12 h-12 text-gray-300 stroke-1" />
              <p className="text-xs uppercase tracking-widest font-bold text-gray-600">
                Your cart is currently empty
              </p>
              <button
                onClick={handleCloseDrawer}
                className="px-5 py-2 rounded-xs bg-[#FDE7B8] text-black text-xs font-bold tracking-widest uppercase hover:bg-[#FCD79B]"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            cart
              .filter((item) => item && item.product)
              .map((item) => (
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
                        aria-label={`Decrease quantity of ${item.product.name}`}
                        className="w-6 h-6 rounded-xs bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-black"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold w-5 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, 1)}
                        aria-label={`Increase quantity of ${item.product.name}`}
                        className="w-6 h-6 rounded-xs bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-black"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    aria-label={`Remove ${item.product.name}`}
                    className="text-gray-400 hover:text-red-500 p-1"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
          )}
        </div>

        {cart.length > 0 && step !== 'confirmed' && (
          <div className="p-4 sm:p-5 border-t border-[#E0E0E0] bg-[#FAF9F7] space-y-3">
            <div className="flex items-center justify-between text-xs font-bold tracking-widest uppercase">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-base text-black font-serif">
                ₹ {cartTotal}
              </span>
            </div>

            {step === 'checkout' ? (
              <button
                type="submit"
                form="checkout-form"
                disabled={isSubmitting}
                className="w-full py-3 px-4 rounded-xs bg-[#1C1C1A] hover:bg-black text-white text-xs font-bold tracking-super uppercase transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>
                  {isSubmitting
                    ? 'Placing Order...'
                    : `PLACE ORDER (₹ ${cartTotal})`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <>
                <p className="text-[10px] text-gray-500 text-center">
                  Taxes calculated at checkout • Studio packaging included
                </p>

                <button
                  onClick={openCheckoutForm}
                  className="w-full py-3 px-4 rounded-xs bg-[#FDE7B8] hover:bg-[#FCD79B] text-black text-xs font-bold tracking-super uppercase transition-all shadow-2xs flex items-center justify-center gap-2"
                >
                  <span>PROCEED TO CHECKOUT</span>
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
              </>
            )}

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
