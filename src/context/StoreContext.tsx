import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProductById } from '../data/products';
import { CartItem, PlacedOrder, ToastMessage } from '../types/store';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from '../utils/format';

const CART_STORAGE_KEY = 'shopease_cart_v1';
const WISHLIST_STORAGE_KEY = 'shopease_wishlist_v1';
const LAST_ORDER_STORAGE_KEY = 'shopease_last_order_v1';

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  lastOrder: PlacedOrder | null;
  cartCount: number;
  wishlistCount: number;
  cartSubtotal: number;
  shippingFee: number;
  cartTotal: number;
  toasts: ToastMessage[];
  addToCart: (productId: string, quantity?: number, options?: { size?: string; color?: string }) => void;
  updateQuantity: (productId: string, quantity: number, selectedSize?: string, selectedColor?: string) => void;
  removeFromCart: (productId: string, selectedSize?: string, selectedColor?: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  moveWishlistToCart: (productId: string) => void;
  saveOrder: (order: PlacedOrder) => void;
  dismissToast: (id: string) => void;
  showToast: (message: string, type?: ToastMessage['type'], actionLabel?: string, actionTo?: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

function matchesItem(
  item: CartItem,
  productId: string,
  selectedSize?: string,
  selectedColor?: string
): boolean {
  return (
    item.productId === productId &&
    (item.selectedSize ?? '') === (selectedSize ?? '') &&
    (item.selectedColor ?? '') === (selectedColor ?? '')
  );
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [lastOrder, setLastOrder] = useState<PlacedOrder | null>(() =>
    readStorage<PlacedOrder | null>(LAST_ORDER_STORAGE_KEY, null)
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    writeStorage(CART_STORAGE_KEY, cart);
  }, [cart]);

  useEffect(() => {
    writeStorage(WISHLIST_STORAGE_KEY, wishlist);
  }, [wishlist]);

  useEffect(() => {
    if (lastOrder) {
      writeStorage(LAST_ORDER_STORAGE_KEY, lastOrder);
    }
  }, [lastOrder]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (
      message: string,
      type: ToastMessage['type'] = 'success',
      actionLabel?: string,
      actionTo?: string
    ) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, type, actionLabel, actionTo }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  const addToCart = useCallback(
    (productId: string, quantity = 1, options?: { size?: string; color?: string }) => {
      const product = getProductById(productId);
      if (!product) return;

      const selectedSize = options?.size ?? product.sizes?.[0];
      const selectedColor = options?.color ?? product.colors?.[0];

      setCart((prev) => {
        const idx = prev.findIndex((i) =>
          matchesItem(i, productId, selectedSize, selectedColor)
        );
        if (idx >= 0) {
          const updated = [...prev];
          const nextQty = Math.min(product.stockCount, updated[idx].quantity + quantity);
          updated[idx] = { ...updated[idx], quantity: nextQty };
          return updated;
        }
        return [
          ...prev,
          {
            productId,
            quantity: Math.min(product.stockCount, Math.max(1, quantity)),
            selectedSize,
            selectedColor,
          },
        ];
      });

      showToast(`Added ${product.name} to cart`, 'success', 'View cart', '/cart');
    },
    [showToast]
  );

  const updateQuantity = useCallback(
    (productId: string, quantity: number, selectedSize?: string, selectedColor?: string) => {
      const product = getProductById(productId);
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter((i) => !matchesItem(i, productId, selectedSize, selectedColor))
        );
        return;
      }
      const maxQty = product ? product.stockCount : 20;
      setCart((prev) =>
        prev.map((i) =>
          matchesItem(i, productId, selectedSize, selectedColor)
            ? { ...i, quantity: Math.min(maxQty, Math.max(1, quantity)) }
            : i
        )
      );
    },
    []
  );

  const removeFromCart = useCallback(
    (productId: string, selectedSize?: string, selectedColor?: string) => {
      const product = getProductById(productId);
      setCart((prev) =>
        prev.filter((i) => !matchesItem(i, productId, selectedSize, selectedColor))
      );
      if (product) {
        showToast(`Removed ${product.name} from cart`, 'info');
      }
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) showToast(`Removed ${product.name} from wishlist`, 'info');
          return prev.filter((id) => id !== productId);
        }
        if (product) {
          showToast(`Saved ${product.name} to wishlist`, 'success', 'View wishlist', '/wishlist');
        }
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const moveWishlistToCart = useCallback(
    (productId: string) => {
      addToCart(productId, 1);
      setWishlist((prev) => prev.filter((id) => id !== productId));
    },
    [addToCart]
  );

  const saveOrder = useCallback((order: PlacedOrder) => {
    setLastOrder(order);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const wishlistCount = wishlist.length;

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = getProductById(item.productId);
        return sum + (product ? product.price * item.quantity : 0);
      }, 0),
    [cart]
  );

  const shippingFee = useMemo(() => {
    if (cartSubtotal === 0) return 0;
    return cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  }, [cartSubtotal]);

  const cartTotal = cartSubtotal + shippingFee;

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      lastOrder,
      cartCount,
      wishlistCount,
      cartSubtotal,
      shippingFee,
      cartTotal,
      toasts,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist,
      moveWishlistToCart,
      saveOrder,
      dismissToast,
      showToast,
    }),
    [
      cart,
      wishlist,
      lastOrder,
      cartCount,
      wishlistCount,
      cartSubtotal,
      shippingFee,
      cartTotal,
      toasts,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist,
      moveWishlistToCart,
      saveOrder,
      dismissToast,
      showToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside a StoreProvider');
  }
  return ctx;
}
