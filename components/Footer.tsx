import Link from "next/link";

export function FooterFull() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="col big">
          <span className="logo" style={{ fontSize: 36 }}>COZY STUFF</span>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#C9C6BE", maxWidth: 420 }}>
            Toko kaos band untuk pendengar setia. Dari barisan depan moshpit sampai playlist di kamar.
          </p>
        </div>
        <div className="col">
          <h4>BELANJA</h4>
          <Link href="/katalog">Katalog</Link>
          <Link href="/katalog?sort=terbaru">Rilisan Baru</Link>
          <Link href="/produk/black-tour#ukuran">Panduan Ukuran</Link>
        </div>
        <div className="col">
          <h4>BANTUAN</h4>
          <Link href="/tentang">Tentang Kami &amp; FAQ</Link>
          <Link href="/checkout">Cara Pemesanan</Link>
          <Link href="/checkout">Pembayaran</Link>
          <Link href="/checkout">Pengiriman</Link>
        </div>
        <div className="col k">
          <h4>KONTAK</h4>
          <span>[ALAMAT TOKO]</span>
          <span>WhatsApp: [NOMOR WA]</span>
          <span>Instagram: [@AKUN_IG]</span>
        </div>
      </div>
      <div className="copy">© 2026 Cozy Stuff. Semua desain band dalam prototipe ini fiktif.</div>
    </footer>
  );
}

export function FooterMini() {
  return <footer className="ftr-min">© 2026 Cozy Stuff · Toko kaos band untuk pendengar setia</footer>;
}
