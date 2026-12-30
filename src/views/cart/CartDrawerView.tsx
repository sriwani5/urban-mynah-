import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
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
  Copy,
  QrCode,
  MapPin,
} from 'lucide-react';
import { useShopController } from '../../controllers/useShopController';
import { useAuthController } from '../../controllers/useAuthController';
import {
  createOrderApi,
  fetchUpiConfigApi,
} from '../../services/api';
import { reverseGeocodeCoords } from '../../services/locationService';
import { LocationMapPickerModal } from './LocationMapPickerModal';

type DrawerStep = 'cart' | 'checkout' | 'upi_qr' | 'confirmed';

export const CartDrawerView: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    startCheckoutNow,
    setStartCheckoutNow,
    cart,
    allProducts,
    addToCart,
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
  const [isLocating, setIsLocating] = useState(false);
  const [isMapPickerOpen, setIsMapPickerOpen] = useState(false);

  useEffect(() => {
    if (isCartOpen && startCheckoutNow && cart.length > 0) {
      setStep('checkout');
      setStartCheckoutNow(false);
    }
  }, [isCartOpen, startCheckoutNow, cart.length, setStartCheckoutNow]);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const paymentMethod = 'UPI';
  const [upiInfo, setUpiInfo] = useState<{
    upiId: string;
    payeeName: string;
    qrDataUrl: string;
    upiLink: string;
  } | null>(null);
  const [utrNumber, setUtrNumber] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    total: number;
    paymentMethod: string;
    utrNumber?: string;
    name: string;
    address: string;
  } | null>(null);

  if (!isCartOpen) return null;

  const openCheckoutForm = () => {
    if (user) {
      if (!customerName) setCustomerName(user.name);
      if (!customerEmail) setCustomerEmail(user.email);
    }
    setStep('checkout');
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
      setUtrNumber('');
    }
    setIsCartOpen(false);
  };

  const finalizeOrder = async (submittedUtr?: string) => {
    setIsSubmitting(true);

    const orderItems = cart
      .filter((item) => item && item.product)
      .map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
      }));

    const result = await createOrderApi(
      orderItems,
      paymentMethod,
      {
        name: customerName.trim(),
        email: customerEmail.trim() || undefined,
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
        pincode: pincode.trim(),
      },
      undefined,
      submittedUtr
    );

    setIsSubmitting(false);

    if (!result.ok) {
      showToast(result.message || 'Could not place order. Please try again.');
      return;
    }

    const orderId =
      result.orderId || `UM-${Date.now().toString().slice(-6)}`;

    setConfirmedOrder({
      orderId,
      total: cartTotal,
      paymentMethod,
      utrNumber: submittedUtr,
      name: customerName.trim(),
      address: `${address.trim()}, ${city.trim()} - ${pincode.trim()}`,
    });

    clearCart();
    setStep('confirmed');
    showToast(`Order ${orderId} confirmed!`);
  };

  const handleProceedFromShipping = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!/^\d{10}$/.test(phone.trim())) {
      showToast('Please enter a valid 10-digit mobile number (numbers only).');
      return;
    }

    setIsSubmitting(true);
    const config = await fetchUpiConfigApi();
    const upiLink = `upi://pay?pa=${encodeURIComponent(config.upiId)}&pn=${encodeURIComponent(config.payeeName)}&am=${cartTotal}&cu=INR&tn=${encodeURIComponent('Urban Mynah Order')}`;
    const qrDataUrl = await QRCode.toDataURL(upiLink, {
      width: 220,
      margin: 2,
    });
    setUpiInfo({
      upiId: config.upiId,
      payeeName: config.payeeName,
      qrDataUrl,
      upiLink,
    });
    setIsSubmitting(false);
    setStep('upi_qr');
  };

  const handleSubmitUtr = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUtr = utrNumber.trim();
    if (cleanUtr.length < 8) {
      showToast('Please enter a valid 8–12 digit UPI UTR number.');
      return;
    }
    await finalizeOrder(cleanUtr);
  };

  const handleCopyUpi = () => {
    if (!upiInfo) return;
    navigator.clipboard?.writeText(upiInfo.upiId);
    showToast(`Copied UPI ID: ${upiInfo.upiId}`);
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      showToast('Location detection is not supported in this browser.');
      return;
    }

    setIsLocating(true);

    const resolveCoordinates = async (position: GeolocationPosition) => {
      try {
        const { latitude, longitude, accuracy } = position.coords;
        const resolved = await reverseGeocodeCoords(latitude, longitude);
        setAddress(resolved.address);
        if (resolved.city) setCity(resolved.city);
        if (resolved.pincode) setPincode(resolved.pincode);

        if (accuracy && accuracy > 1000) {
          showToast(
            'Approximate area detected — please verify or fine-tune on the map.'
          );
        } else {
          showToast('Precise location added to shipping address!');
        }
      } catch {
        showToast('Unable to fetch address details. Please type manually.');
      } finally {
        setIsLocating(false);
      }
    };

    const handleGeoFailure = (geoError: GeolocationPositionError) => {
      setIsLocating(false);
      if (geoError.code === geoError.PERMISSION_DENIED) {
        showToast(
          'Location access blocked. Please allow location in browser settings.'
        );
      } else {
        showToast(
          'Could not detect location right now. Please enter address manually.'
        );
      }
    };

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        void resolveCoordinates(pos);
      },
      (highAccError) => {
        if (highAccError.code === highAccError.PERMISSION_DENIED) {
          handleGeoFailure(highAccError);
          return;
        }
        navigator.geolocation.getCurrentPosition(
          (fallbackPos) => {
            void resolveCoordinates(fallbackPos);
          },
          handleGeoFailure,
          { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
        );
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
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
    <div
      onClick={handleCloseDrawer}
      className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs flex justify-end"
    >
      <div
        role="dialog"
        aria-label="Shopping Cart"
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-5 border-b border-[#E0E0E0] bg-[#EFEFEF] flex items-center justify-between">
          <div className="flex items-center gap-2">
            {(step === 'checkout' || step === 'upi_qr') && (
              <button
                type="button"
                onClick={() => setStep(step === 'upi_qr' ? 'checkout' : 'cart')}
                aria-label="Go Back"
                className="p-1 rounded-full hover:bg-gray-200 text-black transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <ShoppingBag className="w-4 h-4 text-black" />
            <span className="text-xs font-bold tracking-super text-black uppercase">
              {step === 'checkout'
                ? 'SHIPPING & CHECKOUT'
                : step === 'upi_qr'
                ? 'SCAN & PAY VIA UPI'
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
                  {confirmedOrder.paymentMethod === 'UPI'
                    ? 'Order received! Studio team will verify your UTR and confirm shortly.'
                    : 'Your handcrafted order has been received by Urban Mynah Studio.'}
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
                    {confirmedOrder.paymentMethod === 'UPI'
                      ? ' (Verification Pending)'
                      : ''}
                  </span>
                </div>
                {confirmedOrder.utrNumber && (
                  <div className="flex justify-between">
                    <span className="text-gray-500 uppercase tracking-wider text-[10px] font-bold">
                      UTR Number
                    </span>
                    <span className="font-mono font-bold text-black">
                      {confirmedOrder.utrNumber}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-500 uppercase tracking-wider text-[10px] font-bold">
                    Total Amount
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
          ) : step === 'upi_qr' && upiInfo ? (
            <form
              id="upi-verify-form"
              onSubmit={handleSubmitUtr}
              className="space-y-4 text-center"
            >
              <div className="p-4 bg-[#FAF9F7] border border-[#E5E5E5] rounded-xs space-y-3">
                <div className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-widest text-black">
                  <QrCode className="w-4 h-4" />
                  <span>Pay ₹ {cartTotal} to {upiInfo.payeeName}</span>
                </div>

                <div className="flex justify-center">
                  <img
                    src={upiInfo.qrDataUrl}
                    alt="Urban Mynah Studio UPI QR Code"
                    className="w-48 h-48 border border-[#DCDCDC] rounded-xs bg-white p-1"
                  />
                </div>

                <p className="text-[11px] text-gray-600">
                  Scan with G-Pay, PhonePe, Paytm, or any UPI app
                </p>

                <div className="flex items-center justify-between gap-2 p-2 bg-white border border-[#DCDCDC] rounded-xs text-xs">
                  <span className="font-mono font-bold text-black truncate">
                    {upiInfo.upiId}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-[#FDE7B8] hover:bg-[#FCD79B] text-black rounded-xs flex items-center gap-1 shrink-0"
                  >
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </button>
                </div>

                <a
                  href={upiInfo.upiLink}
                  className="inline-block text-[11px] font-bold uppercase tracking-wider text-black underline"
                >
                  Open in UPI App (Mobile)
                </a>
              </div>

              <div className="text-left space-y-1.5">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600">
                  Enter 12-Digit UTR / UPI Transaction ID
                </label>
                <input
                  type="text"
                  required
                  minLength={8}
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value)}
                  placeholder="e.g. 412345678901"
                  className="w-full px-3 py-2 text-xs font-mono bg-[#F9F9F9] border border-[#DCDCDC] rounded-xs focus:outline-none focus:border-black"
                />
                <p className="text-[10px] text-gray-500">
                  You will find the UTR / Reference No. in your UPI app receipt after paying.
                </p>
              </div>
            </form>
          ) : step === 'checkout' ? (
            <form
              id="checkout-form"
              onSubmit={handleProceedFromShipping}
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
                  Email (For Order Updates)
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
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
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                  }
                  placeholder="9876543210"
                  className="w-full px-3 py-2 text-xs bg-[#F9F9F9] border border-[#DCDCDC] rounded-xs focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600">
                    Shipping Address
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsMapPickerOpen(true)}
                      className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#1C1C1A] hover:underline"
                    >
                      <MapPin className="w-3 h-3" />
                      <span>Pick on Map</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleUseCurrentLocation}
                      disabled={isLocating}
                      className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gray-600 hover:text-black hover:underline disabled:opacity-50"
                    >
                      <span>
                        {isLocating ? 'Detecting...' : 'Use GPS'}
                      </span>
                    </button>
                  </div>
                </div>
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

              <div className="p-2.5 bg-[#FAF9F7] border border-[#E5E5E5] rounded-xs text-[11px] font-bold uppercase tracking-wider text-black flex items-center justify-between">
                <span>Payment Mode</span>
                <span className="bg-[#FDE7B8] px-2 py-0.5 rounded-full text-[10px]">
                  UPI QR / G-Pay Only
                </span>
              </div>
            </form>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-8 text-gray-400 space-y-5">
              <div className="space-y-2">
                <ShoppingBag className="w-12 h-12 text-gray-300 stroke-1 mx-auto" />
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

              {allProducts.length > 0 && (
                <div className="w-full pt-4 border-t border-[#EAEAEA] text-left space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    Popular Studio Pieces
                  </p>
                  {allProducts.slice(0, 2).map((p) => (
                    <div
                      key={p.id}
                      className="p-2 bg-[#FAF9F7] border border-[#EAEAEA] rounded-xs flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-10 h-10 object-cover rounded-xs shrink-0"
                        />
                        <div className="min-w-0">
                          <span className="text-[11px] font-bold text-black uppercase block truncate">
                            {p.name}
                          </span>
                          <span className="text-[10px] text-gray-600">
                            ₹ {p.price}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => addToCart(p, 1)}
                        className="px-2.5 py-1 bg-white hover:bg-[#FDE7B8] border border-[#DCDCDC] text-[10px] font-bold uppercase tracking-wider text-black rounded-xs shrink-0"
                      >
                        Add
                      </button>
                    </div>
                  ))}
                </div>
              )}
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

            {step === 'upi_qr' ? (
              <button
                type="submit"
                form="upi-verify-form"
                disabled={isSubmitting}
                className="w-full py-3 px-4 rounded-xs bg-[#1C1C1A] hover:bg-black text-white text-xs font-bold tracking-super uppercase transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>
                  {isSubmitting
                    ? 'Confirming Order...'
                    : 'CONFIRM PAYMENT & PLACE ORDER'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : step === 'checkout' ? (
              <>
                <p className="text-[10px] text-gray-500 text-center">
                  Ships in 5–7 business days • Video preview shared on WhatsApp before dispatch
                </p>
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={isSubmitting}
                  className="w-full py-3 px-4 rounded-xs bg-[#1C1C1A] hover:bg-black text-white text-xs font-bold tracking-super uppercase transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <span>
                    {isSubmitting
                      ? 'Please wait...'
                      : `SHOW UPI QR (₹ ${cartTotal})`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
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

      <LocationMapPickerModal
        isOpen={isMapPickerOpen}
        onClose={() => setIsMapPickerOpen(false)}
        onConfirm={(loc) => {
          setAddress(loc.address);
          if (loc.city) setCity(loc.city);
          if (loc.pincode) setPincode(loc.pincode);
          showToast('Pinned location added to shipping address!');
        }}
      />
    </div>
  );
};
