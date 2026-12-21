import { CheckCircle, X, Package } from 'lucide-react';
import { Order } from '../types/store';

interface OrderConfirmationModalProps {
  order: Order | null;
  formatPrice: (price: number) => string;
  onClose: () => void;
}

export function OrderConfirmationModal({
  order,
  formatPrice,
  onClose,
}: OrderConfirmationModalProps) {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-fade-in text-white">
      <div className="relative w-full max-w-2xl bg-black/80 backdrop-blur-custom border border-white/20 rounded-3xl shadow-2xl p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/25 cursor-pointer border border-white/20"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mb-4 shadow-lg shadow-emerald-950/50">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h2 className="font-display font-medium text-2xl text-white">Order Successfully Placed</h2>
          <p className="text-xs text-purple-200 mt-1 font-normal">Thank you for curating with Aura & Horizon. Your order is confirmed.</p>
        </div>

        <div className="p-4 rounded-2xl bg-black/40 backdrop-blur-custom border border-white/15 space-y-3 mb-6 text-xs font-normal">
          <div className="flex justify-between">
            <span className="text-slate-300">Order Reference:</span>
            <span className="font-mono font-bold text-rose-300">{order.orderId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">Tracking Number:</span>
            <span className="font-mono font-bold text-purple-300">{order.trackingNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-300">Shipping Address:</span>
            <span className="text-right text-slate-200">{order.shippingAddress.address}, {order.shippingAddress.city}</span>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <h4 className="font-display font-medium text-sm text-white">Curated Items ({order.items.length})</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar">
            {order.items.map(item => (
              <div key={item.cartItemId} className="flex justify-between items-center text-xs p-2.5 rounded-xl bg-black/40 border border-white/15 font-normal">
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-purple-300" />
                  <span>{item.title} ({item.selectedSize.name})</span>
                </div>
                <span className="font-semibold text-rose-200">{formatPrice(item.finalItemPrice * item.quantity)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div>
            <p className="text-[10px] text-purple-200 uppercase tracking-wider">Total Paid</p>
            <p className="font-display font-bold text-xl text-rose-200">{formatPrice(order.total)}</p>
          </div>

          <button
            onClick={onClose}
            className="px-8 py-3 rounded-2xl bg-gradient-to-r from-rose-700 to-purple-800 text-white font-medium text-xs shadow-lg cursor-pointer border border-white/20"
          >
            Return to Gallery
          </button>
        </div>
      </div>
    </div>
  );
}
