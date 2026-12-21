import { X, Star, Camera, Award, Check, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { Product, PrintSize, FramingOption } from '../types/store';
import { PRINT_SIZES, FRAMING_OPTIONS } from '../data/mockProducts';

interface ProductModalProps {
  product: Product;
  currency: 'USD' | 'PKR';
  formatPrice: (price: number) => string;
  onClose: () => void;
  onAddToCart: (product: Product, size: PrintSize, framing: FramingOption, quantity: number) => void;
}

export function ProductModal({
  product,
  currency,
  formatPrice,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<PrintSize>(PRINT_SIZES[1]);
  const [selectedFraming, setSelectedFraming] = useState<FramingOption>(FRAMING_OPTIONS[1]);
  const [quantity, setQuantity] = useState(1);

  const calculatedPrice = Math.round(
    product.basePrice * selectedSize.priceMultiplier + selectedFraming.priceModifier
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-fade-in text-white">
      <div className="relative w-full max-w-5xl bg-black/70 backdrop-blur-custom border border-white/20 rounded-3xl shadow-2xl overflow-hidden my-8 flex flex-col lg:flex-row">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 hover:bg-black text-white border border-white/20 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: High-Res Image Preview */}
        <div className="lg:w-1/2 bg-black/50 relative flex items-center justify-center p-6 lg:p-8">
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/15">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-[11px] text-slate-300 bg-black/60 backdrop-blur-custom px-4 py-2 rounded-xl border border-white/20 font-normal">
            <span className="flex items-center gap-1.5 text-rose-200">
              <Camera className="w-3.5 h-3.5" />
              {product.details.camera}
            </span>
            <span>{product.details.location}</span>
          </div>
        </div>

        {/* Right: Customization & Details */}
        <div className="lg:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-6 max-h-[85vh] overflow-y-auto no-scrollbar">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-custom border border-white/20 text-[11px] font-medium text-rose-300 uppercase tracking-wider">
                {product.category}
              </span>
              <div className="flex items-center gap-1 text-amber-400 text-xs font-medium">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-slate-300 font-normal">({product.reviewsCount} reviews)</span>
              </div>
            </div>

            <h2 className="font-display font-medium text-2xl sm:text-3xl text-white mb-2">
              {product.title}
            </h2>
            <p className="text-sm text-slate-300 font-normal leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Print Size Selection */}
            <div className="space-y-3 mb-6">
              <label className="block text-xs font-medium text-purple-200 uppercase tracking-wider">
                1. Select Print Size
              </label>
              <div className="grid grid-cols-2 gap-3">
                {PRINT_SIZES.map(size => (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSize(size)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedSize.id === size.id
                        ? 'bg-gradient-to-br from-purple-900/50 to-rose-950/60 border-rose-400 text-white shadow-md'
                        : 'bg-black/30 backdrop-blur-custom border-white/15 text-slate-300 hover:border-white/30'
                    }`}
                  >
                    <p className="font-display font-medium text-xs text-white">{size.name}</p>
                    <p className="text-[11px] text-purple-200 mt-0.5 font-normal">{size.dimensions}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Framing Options Selection */}
            <div className="space-y-3 mb-6">
              <label className="block text-xs font-medium text-purple-200 uppercase tracking-wider">
                2. Select Framing & Finish
              </label>
              <div className="space-y-2.5">
                {FRAMING_OPTIONS.map(framing => (
                  <div
                    key={framing.id}
                    onClick={() => setSelectedFraming(framing)}
                    className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                      selectedFraming.id === framing.id
                        ? 'bg-gradient-to-r from-purple-900/50 to-rose-950/60 border-rose-400 text-white shadow-md'
                        : 'bg-black/30 backdrop-blur-custom border-white/15 text-slate-300 hover:border-white/30'
                    }`}
                  >
                    <div className="pr-3">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-medium text-xs text-white">{framing.name}</span>
                        {selectedFraming.id === framing.id && (
                          <Check className="w-3.5 h-3.5 text-rose-300" />
                        )}
                      </div>
                      <p className="text-[11px] text-slate-300 mt-0.5 font-normal">{framing.description}</p>
                    </div>
                    <span className="text-xs font-medium text-rose-200 whitespace-nowrap">
                      {framing.priceModifier === 0 ? 'Included' : `+${formatPrice(framing.priceModifier)}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Metadata Box */}
            <div className="p-4 rounded-2xl bg-black/40 backdrop-blur-custom border border-white/15 text-xs space-y-2 text-slate-200 mb-6 font-normal">
              <div className="flex items-center gap-2 text-rose-300 font-medium mb-1">
                <Award className="w-4 h-4" />
                <span>Archival Specifications & Authenticity</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div><span className="text-purple-200 font-medium">Edition Limit:</span> {product.details.editionLimit} prints worldwide</div>
                <div><span className="text-purple-200 font-medium">Paper:</span> {product.details.paperType}</div>
                <div><span className="text-purple-200 font-medium">Aperture:</span> {product.details.aperture}</div>
                <div><span className="text-purple-200 font-medium">ISO:</span> {product.details.iso}</div>
              </div>
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] text-purple-200 uppercase tracking-wider">Total Investment</p>
              <p className="font-display font-bold text-2xl text-rose-200">
                {formatPrice(calculatedPrice)}
              </p>
            </div>

            <button
              onClick={() => {
                onAddToCart(product, selectedSize, selectedFraming, quantity);
                onClose();
              }}
              className="flex-1 max-w-xs py-3.5 px-6 rounded-2xl bg-gradient-to-r from-rose-700 via-pink-600 to-purple-800 hover:from-rose-600 hover:to-purple-700 text-white font-medium text-sm shadow-xl shadow-rose-950/60 transition-all flex items-center justify-center gap-2 cursor-pointer border border-white/25"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Atelier Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
