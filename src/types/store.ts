export interface FramingOption {
  id: string;
  name: string;
  priceModifier: number;
  description: string;
}

export interface PrintSize {
  id: string;
  name: string;
  dimensions: string;
  priceMultiplier: number;
}

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  category: 'Limited Editions' | 'Twilight Horizons' | 'Coastal & Ocean' | 'Forest & Mist' | 'Golden Hour';
  basePrice: number; // in USD
  image: string;
  description: string;
  details: {
    camera: string;
    lens: string;
    aperture: string;
    iso: string;
    location: string;
    editionLimit: number;
    paperType: string;
  };
  inStock: boolean;
  featured?: boolean;
  rating: number;
  reviewsCount: number;
  createdAt: string;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  title: string;
  image: string;
  price: number;
  quantity: number;
  selectedSize: PrintSize;
  selectedFraming: FramingOption;
  finalItemPrice: number;
}

export interface Order {
  orderId: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  currency: 'USD' | 'PKR';
  shippingAddress: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    country: string;
    postalCode: string;
  };
  paymentMethod: 'credit_card' | 'apple_pay' | 'cod' | 'bank_transfer';
  status: 'Processing' | 'Shipped' | 'Delivered';
  trackingNumber: string;
}

export interface StoreState {
  products: Product[];
  cart: CartItem[];
  wishlist: string[]; // product IDs
  orders: Order[];
  currency: 'USD' | 'PKR';
  searchQuery: string;
  selectedCategory: string;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating';
  activeModalProduct: Product | null;
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  isWishlistOpen: boolean;
  isAdminOpen: boolean;
  activeOrderConfirmation: Order | null;
}
