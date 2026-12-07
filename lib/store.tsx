"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { byId } from "./data";

export type CartLine = { id: string; size: string; qty: number };

type Store = {
  ready: boolean;
  cart: CartLine[];
  cartCount: number;
  cartTotal: number;
  addToCart: (id: string, size: string, qty: number) => void;
  changeQty: (index: number, delta: number) => void;
  removeLine: (index: number) => void;
  clearCart: () => void;
  favs: string[];
  toggleFav: (id: string) => boolean;
};

const SAMPLE_CART: CartLine[] = [
  { id: "black-tour", size: "M", qty: 1 },
  { id: "howl-logo", size: "L", qty: 1 },
];

const Ctx = createContext<Store | null>(null);

const read = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem("cs." + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

/** State keranjang & favorit, disimpan di localStorage (tanpa backend). */
export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [favs, setFavs] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // kunjungan pertama: isi 2 produk contoh seperti pada desain
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate dari localStorage setelah mount
    setCart(read<CartLine[]>("cart", SAMPLE_CART));
    setFavs(read<string[]>("favs", []));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("cs.cart", JSON.stringify(cart));
    localStorage.setItem("cs.favs", JSON.stringify(favs));
  }, [cart, favs, ready]);

  const addToCart = useCallback((id: string, size: string, qty: number) => {
    setCart((c) => {
      const i = c.findIndex((l) => l.id === id && l.size === size);
      if (i < 0) return [...c, { id, size, qty }];
      return c.map((l, k) => (k === i ? { ...l, qty: Math.min(10, l.qty + qty) } : l));
    });
  }, []);

  const changeQty = useCallback((index: number, delta: number) => {
    setCart((c) => c.map((l, k) => (k === index ? { ...l, qty: Math.max(1, Math.min(10, l.qty + delta)) } : l)));
  }, []);

  const removeLine = useCallback((index: number) => setCart((c) => c.filter((_, k) => k !== index)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const toggleFav = useCallback(
    (id: string) => {
      const on = !favs.includes(id);
      setFavs(on ? [...favs, id] : favs.filter((x) => x !== id));
      return on;
    },
    [favs],
  );

  const value = useMemo<Store>(
    () => ({
      ready,
      cart,
      cartCount: cart.reduce((a, l) => a + l.qty, 0),
      cartTotal: cart.reduce((a, l) => a + (byId(l.id)?.price ?? 0) * l.qty, 0),
      addToCart,
      changeQty,
      removeLine,
      clearCart,
      favs,
      toggleFav,
    }),
    [ready, cart, favs, addToCart, changeQty, removeLine, clearCart, toggleFav],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore harus dipakai di dalam <StoreProvider>");
  return s;
}
