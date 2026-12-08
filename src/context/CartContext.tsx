import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { CartItem, Product } from '../types';

const CART_STORAGE_KEY = 'masala_atlas_cart_v1';
const WISHLIST_STORAGE_KEY = 'masala_atlas_wishlist_v1';

interface ToastInfo {
  title: string;
  subtitle: string;
  actionLabel?: string;
  actionTo?: string;
}

interface CartContextValue {
  items: CartItem[];
  wishlistIds: string[];
  totalQuantity: number;
  subtotal: number;
  cartPulse: number;
  toast: ToastInfo | null;
  dismissToast: () => void;
  addToCart: (product: Product, packSize?: string, quantity?: number) => void;
  removeFromCart: (itemKey: string) => void;
  updateQuantity: (itemKey: string, nextQuantity: number) => void;
  clearCart: () => void;
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (product: Product) => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function loadInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is CartItem =>
          typeof item?.key === 'string' &&
          typeof item?.productId === 'string' &&
          typeof item?.unitPrice === 'number' &&
          typeof item?.quantity === 'number' &&
          item.quantity > 0
      )
      .map((item) => {
        const matched = PRODUCTS.find((p) => p.id === item.productId || p.slug === item.slug);
        return {
          ...item,
          image: item.image || matched?.image || '/src/assets/images/chicken_biryani_pouch_1796630378061.jpg',
          packetPrimaryHex: item.packetPrimaryHex || matched?.packetPrimaryHex || '#193B2B',
          packetSecondaryHex: item.packetSecondaryHex || matched?.packetSecondaryHex || '#C49A45',
          powderHex: item.powderHex || matched?.powderHex || '#B67725',
        };
      });
  } catch {
    return [];
  }
}

function loadInitialWishlist(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);
  const [wishlistIds, setWishlistIds] = useState<string[]>(loadInitialWishlist);
  const [cartPulse, setCartPulse] = useState(0);
  const [toast, setToast] = useState<ToastInfo | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [items]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [wishlistIds]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const addToCart = (product: Product, packSize?: string, quantity = 1) => {
    const resolvedSize = packSize || product.defaultPackSize;
  const packOption = product.packOptions.find((p) => p.size === resolvedSize);

const originalPrice = packOption ? packOption.price : product.price;

const discount = product.discountPercentage ?? 0;

const safeDiscount =
  Number.isFinite(discount) && discount > 0 && discount <= 100
    ? discount
    : 0;

const unitPrice = Number(
  (originalPrice * (1 - safeDiscount / 100)).toFixed(2)
);
   const safeQty = Number.isFinite(quantity)
  ? Math.max(1, Math.floor(quantity))
  : 1;
    const key = `${product.id}__${resolvedSize}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
  ? { ...item, unitPrice, quantity: item.quantity + safeQty }
  : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          packSize: resolvedSize,
          unitPrice,
          quantity: safeQty,
          image: product.image,
          packetPrimaryHex: product.packetPrimaryHex,
          packetSecondaryHex: product.packetSecondaryHex,
          powderHex: product.powderHex,
        },
      ];
    });

    setCartPulse((p) => p + 1);
    setToast({
      title: `Added ${safeQty} × ${product.name}`,
      subtitle: `${resolvedSize} Demo Pack`,
      actionLabel: 'View Bag',
      actionTo: '/cart',
    });
  };

  const removeFromCart = (itemKey: string) => {
    setItems((prev) => prev.filter((item) => item.key !== itemKey));
  };

  const updateQuantity = (itemKey: string, nextQuantity: number) => {
  if (!Number.isFinite(nextQuantity)) {
    return;
  }

  const safeQuantity = Math.floor(nextQuantity);

  if (safeQuantity <= 0) {
    removeFromCart(itemKey);
    return;
  }

  setItems((prev) =>
    prev.map((item) =>
      item.key === itemKey
        ? { ...item, quantity: safeQuantity }
        : item
    )
  );
};
  const clearCart = () => {
    setItems([]);
  };

  const isWishlisted = (productId: string) => wishlistIds.includes(productId);

  const toggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(product.id);
      const next = exists ? prev.filter((id) => id !== product.id) : [...prev, product.id];
      setToast({
        title: exists ? `Removed from Wishlist` : `Saved ${product.name}`,
        subtitle: exists ? `${product.name} removed from saved spices` : `Added to your local wishlist`,
        actionLabel: 'Shop Spices',
        actionTo: '/shop',
      });
      return next;
    });
  };

  const totalQuantity = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        wishlistIds,
        totalQuantity,
        subtotal,
        cartPulse,
        toast,
        dismissToast: () => setToast(null),
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isWishlisted,
        toggleWishlist,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
