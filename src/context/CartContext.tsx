import { useReducer, useEffect, type ReactNode } from "react";
import type { Product } from "../data/products";
import { CartContext, type CartItem } from "./useCart";

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: "ADD_ITEM"; payload: Product }
  | { type: "REMOVE_ITEM"; payload: string }
  | { type: "UPDATE_QUANTITY"; payload: { id: string; quantity: number } }
  | { type: "CLEAR_CART" };

function cartReducer(state: CartState, action: CartAction): CartState {
  const currentItems = Array.isArray(state.items) ? state.items : [];

  switch (action.type) {
    case "ADD_ITEM": {
      const existing = currentItems.find(
        (item) => item.id === action.payload.id,
      );
      if (existing) {
        return {
          items: currentItems.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      }
      return { items: [...currentItems, { ...action.payload, quantity: 1 }] };
    }
    case "UPDATE_QUANTITY": {
      if (action.payload.quantity <= 0) {
        return {
          items: currentItems.filter((item) => item.id !== action.payload.id),
        };
      }
      return {
        items: currentItems.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item,
        ),
      };
    }
    case "REMOVE_ITEM":
      return {
        items: currentItems.filter((item) => item.id !== action.payload),
      };
    case "CLEAR_CART":
      return { items: [] };
    default:
      return { items: currentItems };
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(
    cartReducer,
    { items: [] } as CartState,
    (): CartState => {
      try {
        const saved = localStorage.getItem("quickcart_items");
        const parsed = saved ? JSON.parse(saved) : [];
        return { items: Array.isArray(parsed) ? (parsed as CartItem[]) : [] };
      } catch {
        return { items: [] };
      }
    },
  );

  const safeItems = Array.isArray(state.items) ? state.items : [];

  useEffect(() => {
    try {
      localStorage.setItem("quickcart_items", JSON.stringify(safeItems));
    } catch (err) {
      console.warn("Could not save cart to localStorage:", err);
    }
  }, [safeItems]);

  const totalItems = safeItems.reduce(
    (sum: number, item: CartItem) => sum + item.quantity,
    0,
  );
  const totalPrice = safeItems.reduce(
    (sum: number, item: CartItem) => sum + item.price * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        items: safeItems,
        totalItems,
        totalPrice,
        addItem: (product) => dispatch({ type: "ADD_ITEM", payload: product }),
        removeItem: (id) => dispatch({ type: "REMOVE_ITEM", payload: id }),
        updateQuantity: (id, quantity) =>
          dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } }),
        clearCart: () => dispatch({ type: "CLEAR_CART" }),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
