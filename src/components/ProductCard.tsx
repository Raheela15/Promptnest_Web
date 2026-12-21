import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types/store';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  currency: 'USD' | 'PKR';
  formatPrice: (price: number) => string;
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCartDirect: (product: Product) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  formatPrice,
  onToggleWishlist,
  onQuickView,
}: ProductCardProps) {
  return (
    <div className="group relative bg-black/40 backdrop-blur-custom rounded-2xl border border-white/15 overflow-hidden shadow-2xl hover:border-white/30 transition-all duration-300 flex flex-col text-white">
      {/* Image Container with Badges & Quick View Overlay */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/50">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
        />

        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
          <button
            onClick={() => onQuickView(product)}
            className="flex-1 mr-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/25 backdrop-blur-custom text-white font-medium text-xs border border-white/20 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
        </div>

        {/* Category & Edition Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-custom border border-white/20 text-[10px] font-medium text-rose-200 uppercase tracking-wider">
            {product.category}
          </span>
        </div>

        {/* Wishlist Heart Button */}
        <button
          onClick={() => onToggleWishlist(product.id)}
          className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-custom border transition-colors cursor-pointer ${
            isWishlisted
              ? 'bg-rose-600 border-rose-500 text-white shadow-lg'
              : 'bg-black/60 border-white/20 text-white hover:border-white/40'
          }`}
          title="Save to Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current text-white' : ''}`} />
        </button>
      </div>

      {/* Product Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[11px] text-purple-200 uppercase tracking-widest font-medium">
              {product.subtitle}
            </span>
            <div className="flex items-center gap-1 text-amber-400 text-xs">
              <Star className="w-3 h-3 fill-current" />
              <span>{product.rating.toFixed(1)}</span>
            </div>
          </div>

          <h3
            onClick={() => onQuickView(product)}
            className="font-display font-medium text-lg text-white hover:text-rose-200 transition-colors cursor-pointer line-clamp-1"
          >
            {product.title}
          </h3>

          <p className="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed font-normal">
            {product.description}
          </p>
        </div>

        {/* Price & Add to Cart */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-purple-300 uppercase tracking-wider">Starting From</p>
            <p className="font-display font-bold text-lg text-rose-200">
              {formatPrice(product.basePrice)}
            </p>
          </div>

          <button
            onClick={() => onQuickView(product)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-rose-700 to-purple-800 hover:from-rose-600 hover:to-purple-700 text-white font-medium text-xs shadow-md shadow-rose-950/40 transition-all cursor-pointer border border-white/20"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Select Options</span>
          </button>
        </div>
      </div>
    </div>
  );
}
