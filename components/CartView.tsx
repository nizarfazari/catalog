"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BackIcon, TrashIcon } from "./Icons";
import { PRODUCTS, byId, imgSrc, rp } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function CartView() {
  const { cart, cartCount, cartTotal, changeQty, removeLine } = useStore();
  const [voucher, setVoucher] = useState("");
  const [vmsg, setVmsg] = useState("");
  const inCart = new Set(cart.map((l) => l.id));
  const empty = cart.length === 0;

  return (
    <main className="pg">
      <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Beranda</Link> / <b>Keranjang</b></nav>
      <h1 className="anton" style={{ fontSize: 56, lineHeight: 1, marginBottom: 28 }}>Keranjang belanja</h1>

      <div className="cols">
        <section className="card list" aria-label="Produk di keranjang">
          <div className="ch"><span>PRODUK ({cartCount})</span><span>SUBTOTAL</span></div>
          {cart.map((l, i) => {
            const p = byId(l.id)!;
            return (
              <div className="ci2" key={l.id + l.size}>
                <Link className="t" href={`/produk/${p.id}`}><Image src={imgSrc(p.img)} alt={p.name} fill sizes="108px" style={{ objectFit: "cover" }} /></Link>
                <div className="m">
                  <span className="b">{p.band}</span>
                  <Link className="n" href={`/produk/${p.id}`}>{p.name}</Link>
                  <span className="d">Warna: {p.color} · Ukuran: {l.size} · {rp(p.price)}</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 8 }}>
                    <div className="qty s">
                      <button type="button" aria-label="Kurangi jumlah" onClick={() => changeQty(i, -1)}>−</button>
                      <span>{l.qty}</span>
                      <button type="button" aria-label="Tambah jumlah" onClick={() => changeQty(i, 1)}>+</button>
                    </div>
                    <button type="button" className="rm" onClick={() => removeLine(i)}><TrashIcon />Hapus</button>
                  </div>
                </div>
                <div className="sub">{rp(p.price * l.qty)}</div>
              </div>
            );
          })}
          {empty && (
            <div className="empty">
              <b style={{ fontSize: 18 }}>Keranjangmu masih kosong</b>
              <Link href="/katalog" style={{ fontWeight: 700, textDecoration: "underline" }}>Mulai belanja</Link>
            </div>
          )}
          <div style={{ padding: "14px 24px" }}>
            <Link href="/katalog" style={{ fontWeight: 700, fontSize: 15, display: "inline-flex", alignItems: "center", gap: 8, minHeight: 44 }}><BackIcon />Lanjut belanja</Link>
          </div>
        </section>

        <aside className="card sum" aria-label="Ringkasan belanja">
          <h2>Ringkasan belanja</h2>
          <label className="f">Kode voucher
            <span className="in-row">
              <input type="text" placeholder="Masukkan kode" value={voucher} onChange={(e) => setVoucher(e.target.value)} />
              <button type="button" className="reset" style={{ padding: "0 16px" }} onClick={() => setVmsg(voucher.trim() ? "Kode voucher tidak valid atau sudah kedaluwarsa." : "Masukkan kode voucher terlebih dahulu.")}>Pakai</button>
            </span>
          </label>
          {vmsg && <p role="status" style={{ margin: "-8px 0 0", fontSize: 13, color: "#5A5852" }}>{vmsg}</p>}
          <div className="ln">
            <div><span>Subtotal ({cartCount} produk)</span><span style={{ fontWeight: 600 }}>{rp(cartTotal)}</span></div>
            <div style={{ color: "#5A5852" }}><span>Ongkos kirim</span><span>Dihitung saat checkout</span></div>
          </div>
          <div className="tot"><b>Total</b><span>{rp(cartTotal)}</span></div>
          <Link className="btn btn-d" href="/checkout" aria-disabled={empty} style={{ height: 56, borderRadius: 4, ...(empty ? { pointerEvents: "none", opacity: 0.4 } : {}) }}>
            Lanjut ke Pemesanan
          </Link>
          <div className="pay-tags"><span>Transfer Bank</span><span>QRIS</span><span>E-Wallet</span><span>COD</span></div>
        </aside>
      </div>

      <section style={{ marginTop: 64 }}>
        <h2 className="anton" style={{ fontSize: 34, marginBottom: 20 }}>Lengkapi koleksimu</h2>
        <div className="grid-p">
          {PRODUCTS.filter((p) => !inCart.has(p.id)).slice(0, 4).map((p) => (
            <Link key={p.id} className="cart-mini" href={`/produk/${p.id}`}>
              <Image src={imgSrc(p.img)} alt={`Kaos ${p.name}`} width={72} height={96} />
              <span><span className="b">{p.band}</span><b>{p.name}</b><span style={{ fontWeight: 700, fontSize: 15 }}>{rp(p.price)}</span></span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
