"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { byId, imgSrc, rp } from "@/lib/data";
import { useStore, type CartLine } from "@/lib/store";

const COURIERS = [
  { name: "JNE Reguler", eta: "2–3 hari", price: 18000 },
  { name: "J&T Express", eta: "2–3 hari", price: 17000 },
  { name: "SiCepat BEST", eta: "1 hari", price: 28000 },
];
const PAYMENTS = [
  { name: "Transfer Bank / Virtual Account", desc: "BCA, BNI, BRI, Mandiri" },
  { name: "E-Wallet / QRIS", desc: "GoPay, OVO, DANA, ShopeePay" },
  { name: "Bayar di Tempat (COD)", desc: "Bayar tunai saat kaos sampai" },
];

type Order = { no: string; total: number; courier: string; pay: string; lines: CartLine[]; sub: number };

export default function CheckoutView() {
  const { ready, cart, cartTotal, clearCart } = useStore();
  const [step, setStep] = useState(1);
  const [courier, setCourier] = useState(0);
  const [pay, setPay] = useState(0);
  const [order, setOrder] = useState<Order | null>(null);

  // setelah pesanan dibuat, ringkasan memakai snapshot order (keranjang sudah dikosongkan)
  const lines = order ? order.lines : cart;
  const sub = order ? order.sub : cartTotal;
  const ship = COURIERS[courier].price;
  const total = sub + ship;

  if (ready && !order && cart.length === 0) {
    return (
      <main className="pg" style={{ paddingTop: 32 }}>
        <div className="card panel" style={{ alignItems: "flex-start" }}>
          <h1 className="anton">Keranjang kosong</h1>
          <p style={{ margin: 0 }}>Tambahkan kaos terlebih dahulu sebelum memesan.</p>
          <Link className="btn btn-d" href="/katalog" style={{ height: 54, borderRadius: 4 }}>Ke Katalog</Link>
        </div>
      </main>
    );
  }

  const place = () => {
    setOrder({ no: "CS-" + Math.random().toString(36).slice(2, 8).toUpperCase(), total, courier: COURIERS[courier].name, pay: PAYMENTS[pay].name, lines: cart, sub: cartTotal });
    clearCart();
    setStep(3);
    window.scrollTo(0, 0);
  };

  return (
    <main className="pg" style={{ paddingTop: 32 }}>
      <ol className="steps" aria-label="Langkah pemesanan">
        {["Pengiriman", "Pembayaran", "Konfirmasi"].map((l, i) => {
          const n = i + 1;
          return (
            <li key={l} className={n < step ? "done" : n === step ? "on" : undefined}>
              <span className="n">{n < step ? "✓" : n}</span><span className="l">{l}</span><span className="ln" />
            </li>
          );
        })}
      </ol>

      <div className="cols">
        <section className="list">
          {step === 1 && (
            <form className="card panel" onSubmit={(e) => { e.preventDefault(); setStep(2); window.scrollTo(0, 0); }}>
              <h1 className="anton">Alamat pengiriman</h1>
              <div className="g2">
                <label className="f">Nama penerima<input type="text" required placeholder="Nama lengkap" autoComplete="name" /></label>
                <label className="f">Nomor HP / WhatsApp<input type="tel" required placeholder="08xx xxxx xxxx" autoComplete="tel" /></label>
              </div>
              <label className="f">Alamat lengkap<textarea required placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan" /></label>
              <div className="g3">
                <label className="f">Provinsi<input type="text" required placeholder="Pilih provinsi" /></label>
                <label className="f">Kota / Kabupaten<input type="text" required placeholder="Pilih kota" /></label>
                <label className="f">Kode pos<input type="text" required inputMode="numeric" placeholder="12345" /></label>
              </div>
              <fieldset className="fs">
                <legend>Pilih kurir</legend>
                {COURIERS.map((c, i) => (
                  <label className="opt" key={c.name}>
                    <input type="radio" name="kurir" checked={courier === i} onChange={() => setCourier(i)} />
                    <span className="t"><b>{c.name}</b><span>Estimasi {c.eta}</span></span>
                    <b>{rp(c.price)}</b>
                  </label>
                ))}
              </fieldset>
              <div className="actions">
                <Link href="/keranjang" style={{ fontWeight: 700, fontSize: 15, minHeight: 44, display: "inline-flex", alignItems: "center" }}>← Kembali ke keranjang</Link>
                <button className="btn btn-d" type="submit" style={{ height: 56, borderRadius: 4, padding: "0 34px" }}>Lanjut ke Pembayaran</button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form className="card panel" onSubmit={(e) => { e.preventDefault(); place(); }}>
              <h1 className="anton">Metode pembayaran</h1>
              <fieldset className="fs">
                <legend className="sr">Metode pembayaran</legend>
                {PAYMENTS.map((p, i) => (
                  <label className="opt" style={{ padding: 18 }} key={p.name}>
                    <input type="radio" name="bayar" checked={pay === i} onChange={() => setPay(i)} />
                    <span className="t"><b>{p.name}</b><span>{p.desc}</span></span>
                  </label>
                ))}
              </fieldset>
              <div className="note">Batas pembayaran 24 jam setelah pesanan dibuat. Instruksi pembayaran ditampilkan setelah konfirmasi.</div>
              <div className="actions">
                <button type="button" onClick={() => setStep(1)} style={{ height: 44, border: 0, background: "transparent", fontWeight: 700, fontSize: 15 }}>← Ubah alamat</button>
                <button className="btn btn-o" type="submit" style={{ height: 56, borderRadius: 4, padding: "0 34px" }}>Buat Pesanan · {rp(total)}</button>
              </div>
            </form>
          )}

          {step === 3 && order && (
            <div className="card panel" style={{ padding: "44px 32px", alignItems: "flex-start", gap: 16 }}>
              <span className="done-ic"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1E6B34" strokeWidth="2.5" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg></span>
              <h1 className="anton" style={{ fontSize: 44 }}>Pesanan diterima!</h1>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "#4A4843", maxWidth: 560 }}>
                Terima kasih sudah berbelanja di Cozy Stuff. Selesaikan pembayaran via {order.pay} sebelum batas waktu. Nomor resi dikirim lewat WhatsApp setelah pesanan diproses.
              </p>
              <div className="g3" style={{ width: "100%" }}>
                <div className="kv"><div className="k">NO. PESANAN</div><div className="v">{order.no}</div></div>
                <div className="kv"><div className="k">TOTAL BAYAR</div><div className="v">{rp(order.total)}</div></div>
                <div className="kv"><div className="k">KURIR</div><div className="v">{order.courier}</div></div>
              </div>
              <div className="row" style={{ marginTop: 8 }}>
                <Link className="btn btn-d" href="/" style={{ height: 54, borderRadius: 4, padding: "0 28px" }}>Kembali ke Beranda</Link>
                <Link className="btn btn-line" href="/katalog" style={{ height: 54, borderRadius: 4, padding: "0 28px" }}>Belanja lagi</Link>
              </div>
            </div>
          )}
        </section>

        <aside className="card sum" aria-label="Ringkasan pesanan">
          <h2>Ringkasan pesanan</h2>
          {lines.map((l) => {
            const p = byId(l.id)!;
            return (
              <div className="os" key={l.id + l.size}>
                <Image src={imgSrc(p.img)} alt={p.name} width={60} height={80} />
                <span><b>{p.name}</b><i>{p.color} · {l.size} · {l.qty}x</i></span>
                <b style={{ fontSize: 14 }}>{rp(p.price * l.qty)}</b>
              </div>
            );
          })}
          <div className="ln">
            <div><span>Subtotal</span><span>{rp(sub)}</span></div>
            <div><span>Ongkir ({COURIERS[courier].name})</span><span>{rp(ship)}</span></div>
          </div>
          <div className="tot"><b>Total</b><span>{rp(total)}</span></div>
        </aside>
      </div>
    </main>
  );
}
