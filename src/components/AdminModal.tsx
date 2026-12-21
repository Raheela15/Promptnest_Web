import { useState } from 'react';
import { X, Shield, Plus, Trash2, RotateCcw, Package, DollarSign, ShoppingCart } from 'lucide-react';
import { Product, Order } from '../types/store';

interface AdminModalProps {
  isOpen: boolean;
  products: Product[];
  orders: Order[];
  currency: 'USD' | 'PKR';
  formatPrice: (price: number) => string;
  onClose: () => void;
  onAddProduct: (product: Omit<Product, 'id' | 'createdAt' | 'rating' | 'reviewsCount'>) => void;
  onDeleteProduct: (id: string) => void;
  onResetStore: () => void;
}

export function AdminModal({
  isOpen,
  products,
  orders,
  formatPrice,
  onClose,
  onAddProduct,
  onDeleteProduct,
  onResetStore,
}: AdminModalProps) {
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'add'>('products');

  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newCategory, setNewCategory] = useState<Product['category']>('Limited Editions');
  const [newPrice, setNewPrice] = useState(450);
  const [newImage, setNewImage] = useState('/images/hero-tree.jpg');
  const [newDescription, setNewDescription] = useState('');

  if (!isOpen) return null;

  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    onAddProduct({
      title: newTitle,
      subtitle: newSubtitle || 'Atelier Masterpiece',
      category: newCategory,
      basePrice: Number(newPrice),
      image: newImage,
      description: newDescription || 'Breathtaking cinematic landscape photograph.',
      details: {
        camera: 'Hasselblad X1D-II',
        lens: '45mm f/4',
        aperture: 'f/11',
        iso: 'ISO 100',
        location: 'Alpine Ridge',
        editionLimit: 50,
        paperType: 'Hahnemühle Photo Rag',
      },
      inStock: true,
      featured: true,
    });
    setNewTitle('');
    setNewSubtitle('');
    setNewDescription('');
    setActiveTab('products');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-fade-in text-white">
      <div className="relative w-full max-w-5xl bg-black/80 backdrop-blur-custom border border-white/20 rounded-3xl shadow-2xl p-6 sm:p-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-white/10 border border-white/20 text-rose-300">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-display font-medium text-xl text-white">Atelier Admin Dashboard</h2>
              <p className="text-xs text-purple-200 font-normal">Manage fine art catalog, orders, and inventory</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white/25 cursor-pointer border border-white/20"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Analytics Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
          <div className="p-4 rounded-2xl bg-black/40 backdrop-blur-custom border border-white/15 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-rose-950/50 text-rose-300 border border-white/15">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-purple-200 uppercase tracking-wider">Total Prints</p>
              <p className="font-display font-bold text-lg text-white">{products.length}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 backdrop-blur-custom border border-white/15 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-purple-950/50 text-purple-200 border border-white/15">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-purple-200 uppercase tracking-wider">Total Orders</p>
              <p className="font-display font-bold text-lg text-white">{orders.length}</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-black/40 backdrop-blur-custom border border-white/15 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-950/50 text-emerald-300 border border-white/15">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-purple-200 uppercase tracking-wider">Total Revenue</p>
              <p className="font-display font-bold text-lg text-emerald-300">{formatPrice(totalRevenue)}</p>
            </div>
          </div>
        </div>

        {/* Tabs & Reset */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-5 py-2 rounded-xl text-xs font-medium cursor-pointer transition-all border ${
                activeTab === 'products' ? 'bg-rose-700 text-white shadow-md border-white/30' : 'bg-black/40 text-slate-300 border-white/15'
              }`}
            >
              Inventory ({products.length})
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-5 py-2 rounded-xl text-xs font-medium cursor-pointer transition-all border ${
                activeTab === 'orders' ? 'bg-rose-700 text-white shadow-md border-white/30' : 'bg-black/40 text-slate-300 border-white/15'
              }`}
            >
              Orders ({orders.length})
            </button>
            <button
              onClick={() => setActiveTab('add')}
              className={`px-5 py-2 rounded-xl text-xs font-medium cursor-pointer transition-all flex items-center gap-1.5 border ${
                activeTab === 'add' ? 'bg-rose-700 text-white shadow-md border-white/30' : 'bg-black/40 text-slate-300 border-white/15'
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Print</span>
            </button>
          </div>

          <button
            onClick={() => {
              if (confirm('Are you sure you want to reset all store data to default?')) {
                onResetStore();
              }
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs hover:bg-rose-900/50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo Store</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto py-6 no-scrollbar">
          {activeTab === 'products' && (
            <div className="space-y-3">
              {products.map(product => (
                <div key={product.id} className="p-4 rounded-2xl bg-black/40 backdrop-blur-custom border border-white/15 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img src={product.image} alt={product.title} className="w-14 h-14 rounded-xl object-cover border border-white/20" />
                    <div>
                      <h4 className="font-display font-medium text-sm text-white">{product.title}</h4>
                      <p className="text-[11px] text-purple-200 font-normal">{product.category} • <span className="text-rose-300">{formatPrice(product.basePrice)}</span></p>
                    </div>
                  </div>
                  <button
                    onClick={() => onDeleteProduct(product.id)}
                    className="p-2 rounded-xl bg-black/50 hover:bg-rose-950 text-slate-300 hover:text-rose-300 cursor-pointer border border-white/20"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <p className="text-center text-slate-300 py-12 text-sm font-normal">No customer orders placed yet.</p>
              ) : (
                orders.map(order => (
                  <div key={order.orderId} className="p-4 rounded-2xl bg-black/40 backdrop-blur-custom border border-white/15 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-mono font-bold text-rose-300">{order.orderId}</span>
                      <span className="text-emerald-400 font-medium">{order.status}</span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-200 font-normal">
                      <span>{order.shippingAddress.fullName} ({order.shippingAddress.city})</span>
                      <span className="font-bold text-white">{formatPrice(order.total)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'add' && (
            <form onSubmit={handleCreateProduct} className="space-y-4 max-w-2xl mx-auto">
              <h3 className="font-display font-medium text-lg text-white mb-2">Add New Fine Art Print</h3>
              <div>
                <label className="block text-xs font-medium text-purple-200 uppercase tracking-wider mb-1">Print Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Celestial Dawn Over Alpine Lake"
                  className="w-full px-4 py-2.5 bg-black/40 backdrop-blur-custom border border-white/20 rounded-xl text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-purple-200 uppercase tracking-wider mb-1">Subtitle</label>
                  <input
                    type="text"
                    value={newSubtitle}
                    onChange={(e) => setNewSubtitle(e.target.value)}
                    placeholder="e.g. Alpine Series"
                    className="w-full px-4 py-2.5 bg-black/40 backdrop-blur-custom border border-white/20 rounded-xl text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-purple-200 uppercase tracking-wider mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-4 py-2.5 bg-black/40 backdrop-blur-custom border border-white/20 rounded-xl text-xs text-white cursor-pointer"
                  >
                    <option value="Limited Editions" className="bg-slate-900">Limited Editions</option>
                    <option value="Twilight Horizons" className="bg-slate-900">Twilight Horizons</option>
                    <option value="Coastal & Ocean" className="bg-slate-900">Coastal & Ocean</option>
                    <option value="Forest & Mist" className="bg-slate-900">Forest & Mist</option>
                    <option value="Golden Hour" className="bg-slate-900">Golden Hour</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-purple-200 uppercase tracking-wider mb-1">Base Price ($ USD)</label>
                  <input
                    type="number"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-black/40 backdrop-blur-custom border border-white/20 rounded-xl text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-purple-200 uppercase tracking-wider mb-1">Image Asset Path</label>
                  <select
                    value={newImage}
                    onChange={(e) => setNewImage(e.target.value)}
                    className="w-full px-4 py-2.5 bg-black/40 backdrop-blur-custom border border-white/20 rounded-xl text-xs text-white cursor-pointer"
                  >
                    <option value="/images/hero-tree.jpg" className="bg-slate-900">Sunset Tree Masterpiece</option>
                    <option value="/src/assets/images/nature_print_purple_dusk_1797420388383.jpg" className="bg-slate-900">Purple Dusk Print</option>
                    <option value="/src/assets/images/nature_print_ocean_horizon_1797420389395.jpg" className="bg-slate-900">Ocean Horizon Print</option>
                    <option value="/src/assets/images/nature_print_golden_canyon_1797420389600.jpg" className="bg-slate-900">Golden Canyon Print</option>
                    <option value="/src/assets/images/nature_print_misty_forest_1797420387339.jpg" className="bg-slate-900">Misty Forest Print</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-purple-200 uppercase tracking-wider mb-1">Description</label>
                <textarea
                  rows={3}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Detailed description of the fine art photograph..."
                  className="w-full px-4 py-2.5 bg-black/40 backdrop-blur-custom border border-white/20 rounded-xl text-xs text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-700 to-purple-800 text-white font-medium text-xs shadow-lg cursor-pointer border border-white/20"
              >
                Publish New Masterpiece
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
