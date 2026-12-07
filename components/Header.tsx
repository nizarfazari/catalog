"use client";

import Form from "next/form";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { BagIcon, HeartIcon, SearchIcon, UserIcon } from "./Icons";

const NAV = [
  { href: "/", label: "Beranda", match: (p: string) => p === "/" },
  { href: "/katalog", label: "Katalog", match: (p: string) => p.startsWith("/katalog") || p.startsWith("/produk") },
  { href: "/tentang", label: "Tentang", match: (p: string) => p.startsWith("/tentang") },
];

export default function Header() {
  const path = usePathname();
  const { cartCount, ready } = useStore();
  const n = ready ? cartCount : 0;
  return (
    <>
      <div className="topbar">Koleksi baru sudah tersedia · Bayar via transfer bank, e-wallet, atau COD</div>
      <header className="hdr">
        <div className="wrap">
          <Link className="logo" href="/">COZY STUFF</Link>
          <nav className="nav" aria-label="Menu utama">
            {NAV.map((l) => (
              <Link key={l.label} href={l.href} className={l.match(path) ? "on" : undefined}>{l.label}</Link>
            ))}
          </nav>
          <div className="hdr-tools">
            {!path.startsWith("/keranjang") && (
            <Form className="search" action="/katalog" role="search">
              <SearchIcon />
              <input type="search" name="q" aria-label="Cari produk" placeholder="Cari band atau kaos…" />
            </Form>
            )}
            <Link className="ico" href="/login" aria-label="Masuk atau akun saya"><UserIcon /></Link>
            <Link className="ico" href="/favorit" aria-label="Favorit"><HeartIcon /></Link>
            <Link className="ico" href="/keranjang" aria-label={`Keranjang belanja, ${n} produk`}>
              <BagIcon />
              {n > 0 && <span className="badge">{n}</span>}
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
