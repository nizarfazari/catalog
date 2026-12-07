"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BagIcon, HeartIcon, InfoIcon } from "./Icons";
import { byId, imgSrc, rp, sizesOf, type Product } from "@/lib/data";
import { useStore } from "@/lib/store";

function FavCard({ p }: { p: Product }) {
  const router = useRouter();
  const { toggleFav, addToCart } = useStore();
  const [size, setSize] = useState("M");
  return (
    <article className="fc">
      <div className="im">
        <Link href={`/produk/${p.id}`}><Image src={imgSrc(p.img)} alt={`Kaos ${p.name} dari ${p.band}`} fill sizes="300px" style={{ objectFit: "cover" }} /></Link>
        <button type="button" className="x" aria-label={`Hapus ${p.name} dari favorit`} onClick={() => toggleFav(p.id)}><HeartIcon fill="#FF5A1F" c="#C2410C" /></button>
        {p.low && <span className="low">Stok tinggal sedikit</span>}
      </div>
      <div className="bd">
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 1, color: "#5A5852" }}>{p.band}</div>
          <Link href={`/produk/${p.id}`} style={{ display: "block", fontWeight: 600, fontSize: 16, marginTop: 3 }}>{p.name}</Link>
          <div style={{ fontWeight: 700, fontSize: 16, marginTop: 6 }}>{rp(p.price)}</div>
        </div>
        <div className="row2">
          <label><span className="sr">Ukuran</span>
            <select value={size} onChange={(e) => setSize(e.target.value)}>{sizesOf(p).map((s) => <option key={s}>{s}</option>)}</select>
          </label>
          <button type="button" className="add" onClick={() => { addToCart(p.id, sizesOf(p).includes(size) ? size : sizesOf(p)[0], 1); router.push("/keranjang"); }}>
            <BagIcon c="#fff" s={18} />Ke Keranjang
          </button>
        </div>
      </div>
    </article>
  );
}

export default function FavoritesView() {
  const { favs } = useStore();
  const list = favs.map(byId).filter((p): p is Product => !!p);
  return (
    <main className="pg">
      <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Beranda</Link> / <b>Favorit</b></nav>
      <div className="favhead">
        <div>
          <h1 className="anton h1p">Favorit saya</h1>
          <p style={{ margin: "8px 0 0", fontSize: 15, color: "#5A5852" }}>{list.length} kaos tersimpan</p>
        </div>
        <Link className="link-u" href="/katalog">Cari kaos lainnya</Link>
      </div>

      <div className="login-note">
        <span><InfoIcon />Masuk ke akunmu supaya daftar favorit tersimpan di semua perangkat.</span>
        <Link className="btn btn-d" href="/login" style={{ height: 44, padding: "0 20px", fontSize: 14, borderRadius: 4 }}>Masuk / Daftar</Link>
      </div>

      <div className="grid-k">{list.map((p) => <FavCard key={p.id} p={p} />)}</div>

      {list.length === 0 && (
        <div className="empty" style={{ padding: "64px 24px", gap: 14 }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C2410C" strokeWidth="1.5" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>
          <b style={{ fontSize: 20 }}>Belum ada kaos favorit</b>
          <p style={{ margin: 0, fontSize: 15, color: "#5A5852" }}>Tekan ikon hati di halaman produk untuk menyimpan kaos incaranmu.</p>
          <Link className="btn btn-o" href="/katalog" style={{ height: 50, borderRadius: 4 }}>Jelajahi Katalog</Link>
        </div>
      )}
    </main>
  );
}
