export type Genre = "ROCK" | "PUNK" | "METAL" | "INDIE";

export type Product = {
  id: string;
  band: string;
  name: string;
  price: number;
  genre: Genre;
  sizes: string; // contoh "S–XXL"
  color: string;
  img: string; // nama file di /public/img (tanpa .jpg)
  low?: boolean;
};

export const PRODUCTS: Product[] = [
  { id: "black-tour", band: "MIDNIGHT STATIC", name: "Black Tour Tee", price: 149000, genre: "ROCK", sizes: "S–XXL", color: "Hitam", img: "38618380439f16c4df280d4e837b7956" },
  { id: "howl-logo", band: "THE PAPER WOLVES", name: "Howl Logo Tee", price: 139000, genre: "INDIE", sizes: "S–XL", color: "Putih / Krem", img: "a117a6cb8b36b26f3448ab516db5ccb0" },
  { id: "riot-club", band: "SUNDOWN RIOT", name: "Riot Club Tee", price: 159000, genre: "PUNK", sizes: "M–XXL", color: "Maroon", img: "b8a1f3cf3ebf87f90969a29e6432950b", low: true },
  { id: "musim-kering", band: "KEMARAU", name: "Musim Kering Tee", price: 149000, genre: "INDIE", sizes: "S–XL", color: "Abu-abu", img: "b6c09a78d26942b3b6f0f0dd34cd992f" },
  { id: "engine-room", band: "VELVET ENGINE", name: "Engine Room Tee", price: 149000, genre: "METAL", sizes: "S–XXL", color: "Hitam", img: "dea33ca02b2ca681f065442aaeefda05", low: true },
  { id: "sampai-pagi", band: "LARUT MALAM", name: "Sampai Pagi Tee", price: 139000, genre: "ROCK", sizes: "M–XL", color: "Navy", img: "cd86805bda0464519280fd643c126a1d" },
  { id: "orbit", band: "HOLLOW SATELLITES", name: "Orbit Tee", price: 159000, genre: "METAL", sizes: "S–XXL", color: "Hitam", img: "8807a1d5a322e3598d176dbe732c38be" },
  { id: "low-tide", band: "GREY HARBOR", name: "Low Tide Tee", price: 139000, genre: "PUNK", sizes: "S–L", color: "Putih / Krem", img: "c093163dfa5cdf21f713a2bff2b3c701" },
  { id: "static-noise", band: "MIDNIGHT STATIC", name: "Static Noise Tee", price: 149000, genre: "ROCK", sizes: "S–XL", color: "Hitam", img: "5a8bb5d58723df84ed5488a772db715e" },
];

export const COLORS: Record<string, string> = {
  Hitam: "#1F1F1F",
  "Putih / Krem": "#FAFAFA",
  "Abu-abu": "#9A9A96",
  Maroon: "#6B1E2A",
  Navy: "#1E2A44",
};

export const SIZE_LIST = ["S", "M", "L", "XL", "XXL"] as const;

export const imgSrc = (id: string) => `/img/${id}.jpg`;
export const rp = (n: number) => "Rp" + n.toLocaleString("id-ID");
export const byId = (id: string) => PRODUCTS.find((p) => p.id === id);
export const sizesOf = (p: Product) => {
  const [a, b] = p.sizes.split("–");
  return SIZE_LIST.slice(SIZE_LIST.indexOf(a as never), SIZE_LIST.indexOf(b as never) + 1) as string[];
};
export const titleCase = (s: string) => s[0] + s.slice(1).toLowerCase();
