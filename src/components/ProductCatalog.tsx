import { Product } from '../types/store';
import { ProductCard } from './ProductCard';
import { SlidersHorizontal, Sparkles } from 'lucide-react';

interface ProductCatalogProps {
  products: Product[];
  wishlist: string[];
  currency: 'USD' | 'PKR';
  selectedCategory: string;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating';
  searchQuery: string;
  onSelectCategory: (cat: string) => void;
  onSortChange: (sort: 'featured' | 'price-low' | 'price-high' | 'rating') => void;
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCartDirect: (product: Product) => void;
  formatPrice: (price: number) => string;
}

const CATEGORIES = [
  'All',
  'Limited Editions',
  'Twilight Horizons',
  'Coastal & Ocean',
  'Forest & Mist',
  'Golden Hour',
];

export function ProductCatalog({
  products,
  wishlist,
  currency,
  selectedCategory,
  sortBy,
  searchQuery,
  onSelectCategory,
  onSortChange,
  onToggleWishlist,
  onQuickView,
  onAddToCartDirect,
  formatPrice,
}: ProductCatalogProps) {
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch =
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.details.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.basePrice - b.basePrice;
    if (sortBy === 'price-high') return b.basePrice - a.basePrice;
    if (sortBy === 'rating') return b.rating - a.rating;
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  return (
    <section id="gallery" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/40 backdrop-blur-custom border border-white/20 text-rose-300 text-xs font-medium tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Museum Collections</span>
          </div>
          <h2 className="font-display font-medium text-3xl sm:text-4xl text-white tracking-tight">
            Archival Fine Art Prints
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-xl font-normal">
            Each photograph is printed on heavyweight archival rag paper with genuine pigment inks, accompanied by a hand-signed Certificate of Authenticity.
          </p>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          <SlidersHorizontal className="w-4 h-4 text-purple-300" />
          <span className="text-xs text-slate-200 font-medium whitespace-nowrap">Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as any)}
            className="px-4 py-2 bg-black/40 backdrop-blur-custom border border-white/20 rounded-xl text-xs font-medium text-white focus:outline-none focus:border-rose-400 cursor-pointer"
          >
            <option value="featured" className="bg-slate-900 text-white">Featured Masterpieces</option>
            <option value="price-low" className="bg-slate-900 text-white">Price: Low to High</option>
            <option value="price-high" className="bg-slate-900 text-white">Price: High to Low</option>
            <option value="rating" className="bg-slate-900 text-white">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Category Pills Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
        {CATEGORIES.map(category => (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`px-5 py-2.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer border ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-rose-700 to-purple-800 text-white shadow-lg shadow-rose-950/50 border-white/30'
                : 'bg-black/30 hover:bg-black/50 backdrop-blur-custom text-slate-200 border-white/15'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center bg-black/30 backdrop-blur-custom rounded-3xl border border-white/15 p-8">
          <p className="font-display font-medium text-lg text-white mb-2">No fine art prints found</p>
          <p className="text-sm text-slate-300 mb-6 font-normal">Try adjusting your search query or selecting a different category.</p>
          <button
            onClick={() => onSelectCategory('All')}
            className="px-6 py-2.5 rounded-full bg-rose-700 hover:bg-rose-600 text-white text-xs font-medium cursor-pointer border border-white/20"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlist.includes(product.id)}
              currency={currency}
              formatPrice={formatPrice}
              onToggleWishlist={onToggleWishlist}
              onQuickView={onQuickView}
              onAddToCartDirect={onAddToCartDirect}
            />
          ))}
        </div>
      )}
    </section>
  );
}
