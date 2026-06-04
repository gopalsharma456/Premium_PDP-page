import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartItem } from "../types/cart";

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  addItem: (incomingItem: CartItem) => void;
  removeItem: (sku: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "premium-pdp-cart";

const CartContext = createContext<CartContextValue | null>(null);

function getInitialCart(): CartItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(getInitialCart);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContextValue>(() => {
    return {
      items,
      itemCount: items.reduce((total, item) => total + item.quantity, 0),

      addItem: (incomingItem: CartItem) => {
        setItems((currentItems) => {
          const existingItem = currentItems.find(
            (item) => item.sku === incomingItem.sku,
          );

          if (existingItem) {
            return currentItems.map((item) => {
              if (item.sku !== incomingItem.sku) {
                return item;
              }

              const mergedQuantity = Math.min(
                item.quantity + incomingItem.quantity,
                incomingItem.maxStock,
              );

              return {
                ...item,
                quantity: mergedQuantity,
                maxStock: incomingItem.maxStock,
              };
            });
          }

          return [
            ...currentItems,
            {
              ...incomingItem,
              quantity: Math.min(incomingItem.quantity, incomingItem.maxStock),
            },
          ];
        });
      },

      removeItem: (sku: string) => {
        setItems((currentItems) =>
          currentItems.filter((item) => item.sku !== sku),
        );
      },

      clearCart: () => {
        setItems([]);
      },
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider.");
  }

  return context;
}
