export type ProductCategory = 'clothing' | 'electronics' | 'home-goods';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  featured: boolean;
  badge?: string;
  shortDescription: string;
  description: string;
  images: string[];
  colors?: string[];
  sizes?: string[];
  specs: ProductSpec[];
  deliveryNote: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  pincode: string;
}

export type PaymentMethod = 'cod' | 'upi';

export interface PlacedOrder {
  orderId: string;
  placedAt: string;
  items: Array<{
    productId: string;
    name: string;
    image: string;
    price: number;
    quantity: number;
    selectedSize?: string;
    selectedColor?: string;
  }>;
  address: ShippingAddress;
  paymentMethod: PaymentMethod;
  upiId?: string;
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  estimatedDelivery: string;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc' | 'name-asc';

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
  actionLabel?: string;
  actionTo?: string;
}
