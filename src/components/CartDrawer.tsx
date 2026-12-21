import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types/store';

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  currency: 'USD' | 'PKR';
  formatPrice: (price: number) => string;
  onClose: () => void;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onOpenCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  cart,
  currency,
  formatPrice,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onOpenCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.finalItemPrice * item.quantity, 0);
  const shippingFee = subtotal > 500 ? 0 : 35;
  const total = subtotal + (cart.length > 0 ? shippingFee : 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fade-in text-white">
      <div className="w-full max-w-md bg-black/75 backdrop-blur-custom border-l border-white/20 h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/40 backdrop-blur-custom">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20 text-rose-300">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-medium text-lg text-white">Atelier Cart</h2>
              <p className="text-xs text-purple-200 font-normal">{cart.length} item(s) selected</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer border border-white/20"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
          {cart.length === 0 ? (
            <div className="text-center py-24 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-rose-300">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="font-display font-medium text-white">Your cart is currently empty</p>
              <p className="text-xs text-slate-300 max-w-xs mx-auto font-normal">
                Explore our gallery of cinematic fine art photography and curate your collection.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-700 to-purple-800 text-white text-xs font-medium cursor-pointer border border-white/20"
              >
                Browse Gallery
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div
                key={item.cartItemId}
                className="p-4 rounded-2xl bg-black/40 backdrop-blur-custom border border-white/15 flex gap-4 items-center"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 rounded-xl object-cover border border-white/20 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-display font-medium text-sm text-white truncate">{item.title}</h4>
                  <p className="text-[11px] text-purple-200 truncate font-normal">{item.selectedSize.name}</p>
                  <p className="text-[10px] text-slate-300 truncate font-normal">{item.selectedFraming.name}</p>

                  <div className="flex items-center justify-between mt-3">
                    <span className="font-display font-bold text-sm text-rose-200">
                      {formatPrice(item.finalItemPrice * item.quantity)}
                    </span>

                    <div className="flex items-center gap-2 bg-black/60 px-2.5 py-1 rounded-lg border border-white/20">
                      <button
                        onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                        className="text-slate-300 hover:text-white cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-medium text-white w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                        className="text-slate-300 hover:text-white cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onRemoveItem(item.cartItemId)}
                  className="text-slate-400 hover:text-rose-300 p-1.5 transition-colors cursor-pointer"
                  title="Remove Item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer & Checkout Summary */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-black/40 backdrop-blur-custom space-y-4">
            <div className="space-y-2 text-xs text-slate-200 font-normal">
              <div className="flex justify-between">
                <span className="text-slate-300">Subtotal</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Global Archival Crate Shipping</span>
                <span className="font-medium">
                  {shippingFee === 0 ? <span className="text-emerald-400">FREE</span> : formatPrice(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/15 text-sm font-medium text-white">
                <span>Total Amount</span>
                <span className="text-rose-200 text-base font-bold">{formatPrice(total)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-purple-200 bg-white/5 p-2.5 rounded-xl border border-white/15 font-normal">
              <ShieldCheck className="w-4 h-4 text-rose-300 shrink-0" />
              <span>Includes 100% money-back guarantee & insured transit.</span>
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenCheckout();
              }}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-700 via-pink-600 to-purple-800 hover:from-rose-600 hover:to-purple-700 text-white font-medium text-sm shadow-xl shadow-rose-950/60 transition-all flex items-center justify-center gap-2 cursor-pointer border border-white/25"
            >
              <span>Proceed to Secure Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
