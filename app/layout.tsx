import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import { StoreProvider } from "@/lib/store";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: { default: "Cozy Stuff — Toko Kaos Band", template: "Cozy Stuff — %s" },
  description: "Toko kaos band untuk pendengar setia. Rock, punk, metal, dan indie.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${anton.variable} ${inter.variable}`}>
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
