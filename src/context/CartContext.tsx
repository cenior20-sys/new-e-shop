// Tools to create cart memory
import { createContext, useContext, useState, type ReactNode } from "react";

// Type for one product
type Product = { id: number; name: string; price: number; image: string };
// Type for product inside cart, it has qty
type CartItem = Product & { qty: number };

// Type for what cart can do
type CartType = {
  cart: CartItem[]; // list of items in cart
  addToCart: (p: Product) => void; // add one item
  removeFromCart: (id: number) => void; // remove one item
  clearCart: () => void; // clear all cart
};

// Create cart memory
const CartContext = createContext<CartType | null>(null);

// Provider - it wraps the whole app so all pages see cart
export function CartProvider({ children }: { children: ReactNode }) {
  // cart starts empty
  const [cart, setCart] = useState<CartItem[]>([]);

  // Add to cart function
  const addToCart = (p: Product) => {
    setCart((prev) => {
      // Check if product already dey for cart
      const found = prev.find((i) => i.id === p.id);
      // If e dey, increase qty by 1
      if (found) return prev.map((i) => i.id === p.id ? { ...i, qty: i.qty + 1 } : i);
      // If e no dey, add am with qty 1
      return [...prev, { ...p, qty: 1 }];
    });
  };
  // Remove from cart
  const removeFromCart = (id: number) => setCart((prev) => prev.filter((i) => i.id !== id));
  // Clear cart after order
  const clearCart = () => setCart([]);

  // Share cart to all pages
  return <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>{children}</CartContext.Provider>;
}
// Hook to use cart in any page
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
}