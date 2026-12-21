import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Product } from '../types/store';

interface WishlistViewProps {
  isOpen: boolean;
  wishlistIds: string[];
  products: Product[];
  currency: 'USD' | 'PKR';
  formatPrice: (price: number) => string;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: Product) => void;
}

export function WishlistView({
  isOpen,
  wishlistIds,
  products,
  formatPrice,
  onClose,
  onToggleWishlist,
  onQuickView,
}: WishlistViewProps) {
  if (!isOpen) return null;

  const wishlistedProducts = products.filter(p => wishlistIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fade-in text-white">
      <div className="w-full max-w-md bg-black/75 backdrop-blur-custom border-l border-white/20 h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/40 backdrop-blur-custom">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-white/10 border border-white/20 text-rose-300">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h2 className="font-display font-medium text-lg text-white">Saved Wishlist</h2>
              <p className="text-xs text-purple-200 font-normal">{wishlistedProducts.length} masterpiece(s)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer border border-white/20"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
          {wishlistedProducts.length === 0 ? (
            <div className="text-center py-24 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-rose-300">
                <Heart className="w-8 h-8" />
              </div>
              <p className="font-display font-medium text-white">Your wishlist is empty</p>
              <p className="text-xs text-slate-300 max-w-xs mx-auto font-normal">
                Click the heart icon on any fine art print to save it to your wishlist.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-700 to-purple-800 text-white text-xs font-medium cursor-pointer border border-white/20"
              >
                Explore Gallery
              </button>
            </div>
          ) : (
            wishlistedProducts.map(product => (
              <div
                key={product.id}
                className="p-4 rounded-2xl bg-black/40 backdrop-blur-custom border border-white/15 flex gap-4 items-center"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-20 h-20 rounded-xl object-cover border border-white/20 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-display font-medium text-sm text-white truncate">{product.title}</h4>
                  <p className="text-[11px] text-purple-200 font-normal">{product.category}</p>
                  <p className="font-display font-bold text-sm text-rose-200 mt-1">
                    {formatPrice(product.basePrice)}
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => {
                      onClose();
                      onQuickView(product);
                    }}
                    className="p-2 rounded-xl bg-purple-900/50 hover:bg-purple-800 text-white text-xs cursor-pointer border border-white/20"
                    title="View Options"
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onToggleWishlist(product.id)}
                    className="p-2 rounded-xl bg-black/40 hover:bg-rose-950/50 text-slate-300 hover:text-rose-300 cursor-pointer border border-white/20"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
