import { useState } from 'react';
import { X, ShieldCheck, CreditCard, CheckCircle2 } from 'lucide-react';
import { CartItem, Order } from '../types/store';

interface CheckoutModalProps {
  isOpen: boolean;
  cart: CartItem[];
  currency: 'USD' | 'PKR';
  formatPrice: (price: number) => string;
  onClose: () => void;
  onSubmitOrder: (orderData: Omit<Order, 'orderId' | 'date' | 'status' | 'trackingNumber'>) => void;
}

export function CheckoutModal({
  isOpen,
  cart,
  currency,
  formatPrice,
  onClose,
  onSubmitOrder,
}: CheckoutModalProps) {
  const [formData, setFormData] = useState({
    fullName: 'Alexander Wright',
    email: 'alexander@fineartatelier.com',
    phone: '+1 (555) 382-9102',
    address: '742 Evergreen Terrace, Suite 400',
    city: 'San Francisco, CA',
    country: 'United States',
    postalCode: '94107',
    paymentMethod: 'credit_card' as 'credit_card' | 'apple_pay' | 'cod' | 'bank_transfer',
  });

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.finalItemPrice * item.quantity, 0);
  const shippingFee = subtotal > 500 ? 0 : 35;
  const total = subtotal + shippingFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitOrder({
      items: cart,
      subtotal,
      shippingFee,
      total,
      currency,
      shippingAddress: { ...formData },
      paymentMethod: formData.paymentMethod,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-fade-in text-white">
      <div className="relative w-full max-w-4xl bg-black/75 backdrop-blur-custom border border-white/20 rounded-3xl shadow-2xl overflow-hidden my-8 flex flex-col lg:flex-row">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 hover:bg-black text-white border border-white/20 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Order Summary */}
        <div className="lg:w-5/12 bg-black/50 p-6 lg:p-8 border-r border-white/10 flex flex-col justify-between">
          <div>
            <h3 className="font-display font-medium text-lg text-white mb-4">Order Summary</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto no-scrollbar pr-2">
              {cart.map(item => (
                <div key={item.cartItemId} className="flex items-center gap-3 text-xs">
                  <img src={item.image} alt={item.title} className="w-12 h-12 rounded-lg object-cover border border-white/25 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-white truncate">{item.title}</p>
                    <p className="text-purple-200 text-[10px] font-normal">{item.selectedSize.name} × {item.quantity}</p>
                  </div>
                  <span className="font-semibold text-rose-200">{formatPrice(item.finalItemPrice * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-white/15 space-y-2 text-xs font-normal">
              <div className="flex justify-between text-slate-300">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Shipping Crate</span>
                <span>{shippingFee === 0 ? 'FREE' : formatPrice(shippingFee)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-white/15 text-sm font-medium text-white">
                <span>Total Amount</span>
                <span className="text-rose-200 text-lg font-bold">{formatPrice(total)}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 p-3 rounded-2xl bg-white/5 border border-white/15 text-[11px] text-purple-200 flex items-center gap-2.5 font-normal">
            <ShieldCheck className="w-5 h-5 text-rose-300 shrink-0" />
            <span>256-Bit SSL Bank Grade Secure Atelier Checkout</span>
          </div>
        </div>

        {/* Right: Checkout Form */}
        <div className="lg:w-7/12 p-6 lg:p-8 max-h-[85vh] overflow-y-auto no-scrollbar">
          <h2 className="font-display font-medium text-2xl text-white mb-2">Secure Checkout</h2>
          <p className="text-xs text-slate-300 mb-6 font-normal">Enter your shipping details for worldwide white-glove art delivery.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-purple-200 uppercase tracking-wider mb-1">Full Name</label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-4 py-2.5 bg-black/40 backdrop-blur-custom border border-white/20 rounded-xl text-xs text-white focus:outline-none focus:border-rose-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-purple-200 uppercase tracking-wider mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 bg-black/40 backdrop-blur-custom border border-white/20 rounded-xl text-xs text-white focus:outline-none focus:border-rose-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-purple-200 uppercase tracking-wider mb-1">Phone Number</label>
                <input
                  type="text"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2.5 bg-black/40 backdrop-blur-custom border border-white/20 rounded-xl text-xs text-white focus:outline-none focus:border-rose-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-purple-200 uppercase tracking-wider mb-1">Street Address</label>
              <input
                type="text"
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-2.5 bg-black/40 backdrop-blur-custom border border-white/20 rounded-xl text-xs text-white focus:outline-none focus:border-rose-400"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-purple-200 uppercase tracking-wider mb-1">City / State</label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-2.5 bg-black/40 backdrop-blur-custom border border-white/20 rounded-xl text-xs text-white focus:outline-none focus:border-rose-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-purple-200 uppercase tracking-wider mb-1">Country</label>
                <input
                  type="text"
                  required
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className="w-full px-4 py-2.5 bg-black/40 backdrop-blur-custom border border-white/20 rounded-xl text-xs text-white focus:outline-none focus:border-rose-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-purple-200 uppercase tracking-wider mb-1">Postal Code</label>
                <input
                  type="text"
                  required
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  className="w-full px-4 py-2.5 bg-black/40 backdrop-blur-custom border border-white/20 rounded-xl text-xs text-white focus:outline-none focus:border-rose-400"
                />
              </div>
            </div>

            {/* Payment Method Selection */}
            <div>
              <label className="block text-xs font-medium text-purple-200 uppercase tracking-wider mb-2">Payment Method</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'credit_card' })}
                  className={`p-3 rounded-xl border text-left text-xs font-medium flex items-center gap-2 cursor-pointer ${
                    formData.paymentMethod === 'credit_card'
                      ? 'bg-purple-900/50 border-rose-400 text-white'
                      : 'bg-black/30 backdrop-blur-custom border-white/15 text-slate-300'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-rose-300" />
                  <span>Credit / Debit Card</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                  className={`p-3 rounded-xl border text-left text-xs font-medium flex items-center gap-2 cursor-pointer ${
                    formData.paymentMethod === 'cod'
                      ? 'bg-purple-900/50 border-rose-400 text-white'
                      : 'bg-black/30 backdrop-blur-custom border-white/15 text-slate-300'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Cash on Delivery</span>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-700 via-pink-600 to-purple-800 hover:from-rose-600 hover:to-purple-700 text-white font-medium text-sm shadow-xl shadow-rose-950/60 transition-all cursor-pointer mt-4 border border-white/25"
            >
              Complete Secure Order ({formatPrice(total)})
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
