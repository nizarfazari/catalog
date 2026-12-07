import type { Metadata } from "next";
import CartView from "@/components/CartView";

export const metadata: Metadata = { title: "Keranjang" };

export default function KeranjangPage() {
  return <CartView />;
}
