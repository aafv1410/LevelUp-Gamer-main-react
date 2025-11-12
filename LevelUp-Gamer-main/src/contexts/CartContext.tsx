

import { createContext, useContext, useState, type ReactNode } from "react";
import { type Product } from "./DataContext"; 
import { useData } from "./DataContext"; 

export type CartItem = Product & { qty: number };

type CartContextType = {
  items: CartItem[];
  addToCart: (p: Product) => void;
  removeOne: (id: number) => void;
  removeAll: (id: number) => void;
  clearCart: () => void;
  formatCLP: (n: number) => string;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  
  const { products } = useData(); 

  //funcion añadir al carrito
  const addToCart = (p: Product) => {
    
    //Verificamos el stock real del producto
    const productInStock = products.find(prod => prod.id === p.id);
    if (!productInStock) return;

    setItems((prev) => {
      const exists = prev.find((it) => it.id === p.id);
      const currentQty = exists ? exists.qty : 0;


      if (currentQty >= productInStock.stock) {

        return prev;
      }


      if (!exists) return [...prev, { ...p, qty: 1 }];
      return prev.map((it) =>
        it.id === p.id ? { ...it, qty: it.qty + 1 } : it
      );
    });
  };

  const removeOne = (id: number) => {
    setItems((prev) => {
      const it = prev.find((x) => x.id === id);
      if (!it) return prev;
      if (it.qty === 1) return prev.filter((x) => x.id !== id);
      return prev.map((x) => (x.id === id ? { ...x, qty: x.qty - 1 } : x));
    });
  };

  const removeAll = (id: number) => {
    setItems((prev) => prev.filter((x) => x.id !== id));
  };

  const clearCart = () => setItems([]);
  
  const formatCLP = (n: number) =>
    new Intl.NumberFormat("es-CL", {
      style: "currency",
      currency: "CLP",
      maximumFractionDigits: 0,
    }).format(n);
    
  return (
    <CartContext.Provider
      value={{ items, addToCart, removeOne, removeAll, clearCart, formatCLP }}
    >
      {children}
    </CartContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
};