"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ProductCard from "./ProductCard";
import { BagIcon, HeartIcon, ReturnIcon, TruckIcon } from "./Icons";
import { COLORS, PRODUCTS, imgSrc, rp, sizesOf, titleCase, type Product } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function ProductView({ product: p }: { product: Product }) {
  const router = useRouter();
  const { addToCart, favs, toggleFav } = useStore();
  const sizes = sizesOf(p);
  const views: [string, string][] =
    p.id === "black-tour"
      ? [["Tampak depan", p.img], ["Tampak belakang", "60d3546ba194fe4cc5a0eb0545705d1d"], ["Dipakai model", "3902a594538cc0098d9ece53ac800dd7"], ["Detail sablon", "a4c87af1a01842b743868fbed326df94"]]
      : [["Tampak depan", p.img]];
  const [size, setSize] = useState(sizes.includes("M") ? "M" : sizes[0]);
  const [qty, setQty] = useState(1);
  const [view, setView] = useState(0);
  const [msg, setMsg] = useState<"cart" | "fav" | null>(null);
  const fav = favs.includes(p.id);

  const desc =
    p.id === "black-tour"
      ? "Kaos merchandise resmi Midnight Static dari rangkaian tur. Sablon depan motif lingkaran retak, sablon belakang daftar kota tur. Potongan regular fit. [LENGKAPI BAHAN & TEKNIK SABLON]"
      : `Kaos merchandise ${p.band} dengan sablon depan bertema ${p.name.replace(/ Tee$/, "")}. Potongan regular fit. [LENGKAPI BAHAN & TEKNIK SABLON]`;

  return (
    <main className="pg" style={{ paddingTop: 24 }}>
      <nav className="crumb" aria-label="Breadcrumb" style={{ marginBottom: 24 }}>
        <Link href="/">Beranda</Link> / <Link href="/katalog">Katalog</Link> / <Link href={`/katalog?genre=${p.genre}`}>{titleCase(p.genre)}</Link> / <b>{p.name}</b>
      </nav>

      <div className="dwrap">
        <div className="gal">
          {views.length > 1 && (
            <div className="thumbs">
              {views.map((v, i) => (
                <button key={v[0]} type="button" aria-label={v[0]} aria-pressed={i === view} onClick={() => setView(i)}>
                  <Image src={imgSrc(v[1])} alt="" fill sizes="88px" style={{ objectFit: "cover" }} />
                </button>
              ))}
            </div>
          )}
          <div className="main-img">
            <Image src={imgSrc(views[view][1])} alt={`${views[view][0]} — ${p.name}`} fill priority sizes="(max-width: 900px) 100vw, 560px" style={{ objectFit: "cover" }} />
            <span>{views[view][0]}</span>
          </div>
        </div>

        <div className="info">
          <div>
            <span className="kicker" style={{ letterSpacing: 2 }}>{p.band} · {p.genre}</span>
            <h1 className="anton">{p.name}</h1>
            <div className="price-row"><b>{rp(p.price)}</b><span className="stock">{p.low ? "Stok tinggal sedikit" : "Stok tersedia"}</span></div>
          </div>

          <div>
            <div className="lbl">Warna: <span>{p.color}</span></div>
            <span className="sw" role="img" aria-label={`${p.color}, dipilih`} style={{ background: COLORS[p.color] }} />
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
              <span className="lbl" style={{ margin: 0 }}>Ukuran: <span>{size}</span></span>
              <a href="#ukuran" style={{ fontSize: 14, fontWeight: 600, textDecoration: "underline" }}>Panduan ukuran</a>
            </div>
            <div className="sizes">
              {sizes.map((s) => (
                <button key={s} type="button" className="szbig" aria-pressed={s === size} onClick={() => setSize(s)}>{s}</button>
              ))}
            </div>
          </div>

          <div className="buy">
            <div className="qty">
              <button type="button" aria-label="Kurangi jumlah" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span>{qty}</span>
              <button type="button" aria-label="Tambah jumlah" onClick={() => setQty(Math.min(10, qty + 1))}>+</button>
            </div>
            <button type="button" className="btn btn-d" style={{ flex: "1 1 220px", height: 56, borderRadius: 4 }} onClick={() => { addToCart(p.id, size, qty); setMsg("cart"); }}>
              <BagIcon c="#fff" s={20} />Tambah ke Keranjang
            </button>
          </div>
          <div className="row" style={{ flexWrap: "nowrap" }}>
            <button type="button" className="btn btn-o" style={{ flex: 1, height: 56, borderRadius: 4, border: 0 }} onClick={() => { addToCart(p.id, size, qty); router.push("/checkout"); }}>Beli Sekarang</button>
            <button type="button" className="favbtn" aria-pressed={fav} aria-label={fav ? "Hapus dari favorit" : "Simpan ke favorit"} onClick={() => setMsg(toggleFav(p.id) ? "fav" : null)}>
              <HeartIcon s={24} fill={fav ? "#FF5A1F" : "none"} c={fav ? "#C2410C" : "#141414"} />
            </button>
          </div>
          {msg && (
            <p className="toast" role="status">
              {msg === "cart" ? <>Ditambahkan ke keranjang. <Link href="/keranjang">Lihat Keranjang</Link></> : <>Tersimpan di Favorit. <Link href="/favorit">Lihat Favorit</Link></>}
            </p>
          )}

          <div className="perks">
            <span><TruckIcon s={20} c="#141414" />Dikirim 1–2 hari kerja setelah pembayaran</span>
            <span><ReturnIcon />Tukar ukuran maksimal 7 hari [SESUAIKAN KEBIJAKAN TOKO]</span>
          </div>

          <div className="sep"><h2>Deskripsi produk</h2><p>{desc}</p></div>

          <div className="sep" id="ukuran">
            <h2 style={{ marginBottom: 12 }}>Panduan ukuran (cm)</h2>
            <div style={{ overflowX: "auto", background: "#fff", borderRadius: 6 }}>
              <table>
                <thead><tr><th>Ukuran</th><th>Lebar dada</th><th>Panjang badan</th></tr></thead>
                <tbody>
                  {[["S", 48, 68], ["M", 51, 71], ["L", 54, 74], ["XL", 57, 76], ["XXL", 60, 78]].map(([s, a, b]) => (
                    <tr key={s}><td>{s}</td><td>{a}</td><td>{b}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ marginTop: 8, fontSize: 13, color: "#5A5852" }}>Toleransi ukuran 1–2 cm. Model tinggi ±178 cm memakai ukuran L.</p>
          </div>
        </div>
      </div>

      <section style={{ marginTop: 80 }}>
        <div className="sec-head"><h2 className="anton" style={{ fontSize: 40 }}>Kamu mungkin juga suka</h2><Link className="link-u" href="/katalog">Lihat katalog</Link></div>
        <div className="grid-p">{PRODUCTS.filter((x) => x.id !== p.id).slice(0, 4).map((x) => <ProductCard key={x.id} p={x} showSizes={false} />)}</div>
      </section>
    </main>
  );
}
