import { useState, useEffect } from 'react';
import { Product, CartItem, Order, PrintSize, FramingOption } from '../types/store';
import { INITIAL_PRODUCTS } from '../data/mockProducts';

const STORAGE_KEYS = {
  PRODUCTS: 'aura_horizon_products_v1',
  CART: 'aura_horizon_cart_v1',
  WISHLIST: 'aura_horizon_wishlist_v1',
  ORDERS: 'aura_horizon_orders_v1',
  CURRENCY: 'aura_horizon_currency_v1',
};

export function useStore() {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WISHLIST);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return [];
  });

  const [currency, setCurrency] = useState<'USD' | 'PKR'>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CURRENCY);
      if (saved === 'USD' || saved === 'PKR') return saved;
    } catch {
      // fallback
    }
    return 'USD';
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [activeOrderConfirmation, setActiveOrderConfirmation] = useState<Order | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch (e) {
      console.error(e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENCY, currency);
    } catch (e) {
      console.error(e);
    }
  }, [currency]);

  // Currency conversion rate: 1 USD = 280 PKR approximately
  const exchangeRate = 280;

  const formatPrice = (usdAmount: number) => {
    if (currency === 'PKR') {
      const pkrAmount = Math.round(usdAmount * exchangeRate);
      return `₨ ${pkrAmount.toLocaleString()}`;
    }
    return `$${usdAmount.toLocaleString()}`;
  };

  const addToCart = (product: Product, size: PrintSize, framing: FramingOption, quantity: number = 1) => {
    const itemPrice = Math.round((product.basePrice * size.priceMultiplier + framing.priceModifier));
    const cartItemId = `${product.id}-${size.id}-${framing.id}`;

    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(item => item.cartItemId === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        const newItem: CartItem = {
          cartItemId,
          productId: product.id,
          title: product.title,
          image: product.image,
          price: product.basePrice,
          quantity,
          selectedSize: size,
          selectedFraming: framing,
          finalItemPrice: itemPrice,
        };
        return [...prevCart, newItem];
      }
    });
    setIsCartOpen(true);
  };

  const updateCartQuantity = (cartItemId: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.cartItemId === cartItemId) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      });
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCart(prev => prev.filter(item => item.cartItemId !== cartItemId));
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const createOrder = (orderData: Omit<Order, 'orderId' | 'date' | 'status' | 'trackingNumber'>) => {
    const newOrder: Order = {
      ...orderData,
      orderId: `AH-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString(),
      status: 'Processing',
      trackingNumber: `TRK-${Math.floor(10000000 + Math.random() * 90000000)}`,
    };

    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setIsCheckoutOpen(false);
    setActiveOrderConfirmation(newOrder);
  };

  // Admin Actions
  const addProduct = (newProduct: Omit<Product, 'id' | 'createdAt' | 'rating' | 'reviewsCount'>) => {
    const product: Product = {
      ...newProduct,
      id: `prod-${Date.now()}`,
      rating: 5.0,
      reviewsCount: 1,
      createdAt: new Date().toISOString(),
    };
    setProducts(prev => [product, ...prev]);
  };

  const updateProduct = (updated: Product) => {
    setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const resetStoreToDefault = () => {
    setProducts(INITIAL_PRODUCTS);
    setCart([]);
    setWishlist([]);
    setOrders([]);
    localStorage.clear();
  };

  return {
    products,
    cart,
    wishlist,
    orders,
    currency,
    searchQuery,
    selectedCategory,
    sortBy,
    activeModalProduct,
    isCartOpen,
    isCheckoutOpen,
    isWishlistOpen,
    isAdminOpen,
    activeOrderConfirmation,
    setCurrency,
    setSearchQuery,
    setSelectedCategory,
    setSortBy,
    setActiveModalProduct,
    setIsCartOpen,
    setIsCheckoutOpen,
    setIsWishlistOpen,
    setIsAdminOpen,
    setActiveOrderConfirmation,
    formatPrice,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    toggleWishlist,
    createOrder,
    addProduct,
    updateProduct,
    deleteProduct,
    resetStoreToDefault,
  };
}
