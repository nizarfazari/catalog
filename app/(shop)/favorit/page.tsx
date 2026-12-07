import type { Metadata } from "next";
import FavoritesView from "@/components/FavoritesView";

export const metadata: Metadata = { title: "Favorit" };

export default function FavoritPage() {
  return <FavoritesView />;
}
