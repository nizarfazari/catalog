import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevIcon } from "@/components/Icons";

export const metadata: Metadata = { title: "Tentang Kami" };

const VALUES = [
  { n: "01", t: "Foto apa adanya", d: "Setiap kaos ditampilkan dari depan, belakang, dan saat dipakai, agar tidak ada kejutan saat paket datang." },
  { n: "02", t: "Ukuran yang jujur", d: "Lebar dada dan panjang badan dicantumkan di setiap produk, lengkap dengan toleransi ukurannya." },
  { n: "03", t: "Belanja tanpa ribet", d: "Checkout dalam tiga langkah dengan pilihan transfer bank, e-wallet, atau bayar di tempat." },
];
const CONTACTS = [["WHATSAPP", "[NOMOR WA]"], ["INSTAGRAM", "[@AKUN_IG]"], ["EMAIL", "[EMAIL TOKO]"], ["ALAMAT", "[ALAMAT TOKO]"]];
const FAQS = [
  ["Metode pembayaran apa saja yang tersedia?", "Transfer bank / virtual account, e-wallet / QRIS, dan bayar di tempat (COD)."],
  ["Berapa lama pesanan dikirim?", "Pesanan dikirim 1–2 hari kerja setelah pembayaran dikonfirmasi. Nomor resi dikirim lewat WhatsApp."],
  ["Bagaimana kalau ukurannya tidak pas?", "Cek panduan ukuran di halaman produk sebelum membeli. Untuk penukaran ukuran: [SESUAIKAN KEBIJAKAN TOKO]."],
  ["Apakah perlu membuat akun untuk berbelanja?", "Tidak wajib. Akun membantu menyimpan favorit, alamat, dan riwayat pesanan."],
];

export default function TentangPage() {
  return (
    <>
      <section className="thero">
        <Image src="/img/2719c3cb5c84fe76d7a901b50a51b37a.jpg" alt="Gigs akustik yang hangat di sebuah kafe" fill priority sizes="100vw" style={{ objectFit: "cover" }} />
        <div className="shade" />
        <div className="in">
          <nav className="crumb" style={{ margin: 0, color: "#E4E0D8" }} aria-label="Breadcrumb"><Link href="/" style={{ color: "#E4E0D8" }}>Beranda</Link> / <b style={{ color: "#fff" }}>Tentang Kami</b></nav>
          <h1 className="anton">Dibuat oleh pendengar, untuk pendengar.</h1>
          <p>Cozy Stuff adalah toko kaos band untuk kamu yang ingin membawa musik favorit ke mana pun, dari gigs kecil sampai keseharian.</p>
        </div>
      </section>

      <section className="wrap story" style={{ paddingTop: 80 }}>
        <div className="tx">
          <span className="kicker">CERITA KAMI</span>
          <h2 className="anton">Berawal dari barisan depan.</h2>
          <p>Cozy Stuff berdiri sejak [TAHUN BERDIRI] di [KOTA]. Berawal dari kebiasaan berburu merch di setiap gigs, kami ingin membuat tempat yang memudahkan pendengar menemukan kaos band tanpa harus menebak ukuran atau bingung cara memesan.</p>
          <p>Setiap produk kami foto apa adanya, lengkap dengan panduan ukuran, agar yang kamu terima sesuai dengan yang kamu lihat. [SESUAIKAN DENGAN CERITA ASLI TOKO]</p>
        </div>
        <div className="ph">
          <Image src="/img/419ea1f86557f3d3cd78b3d1ffc72847.jpg" alt="Penonton gigs punk" width={400} height={360} />
          <Image src="/img/3902a594538cc0098d9ece53ac800dd7.jpg" alt="Model memakai kaos Cozy Stuff" width={400} height={360} />
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 88 }}>
        <span className="kicker">YANG KAMI PEGANG</span>
        <h2 className="anton" style={{ fontSize: 44, margin: "10px 0 28px" }}>Tiga janji kecil</h2>
        <div className="vals">
          {VALUES.map((v) => (
            <div className="card val" key={v.n}><span className="n">{v.n}</span><h3>{v.t}</h3><p>{v.d}</p></div>
          ))}
        </div>
      </section>

      <section className="wrap contact" style={{ paddingTop: 88 }}>
        <div className="l">
          <span className="kicker">HUBUNGI KAMI</span>
          <h2 className="anton" style={{ fontSize: 44 }}>Ada pertanyaan?</h2>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: "#4A4843" }}>Tim kami siap membantu soal ukuran, stok, dan status pesanan.</p>
          <div className="ctiles">
            {CONTACTS.map(([k, v]) => (<div className="card ctile" key={k}><span>{k}</span><b style={{ fontSize: 15 }}>{v}</b></div>))}
          </div>
          <span style={{ fontSize: 14, color: "#5A5852" }}>Jam operasional: [HARI &amp; JAM BUKA]</span>
        </div>
        <div className="r">
          <h3 style={{ fontSize: 20, marginBottom: 6 }}>Pertanyaan yang sering diajukan</h3>
          {FAQS.map(([q, a]) => (
            <details key={q}><summary>{q}<ChevIcon /></summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ padding: "88px 24px" }}>
        <div className="cta"><h2 className="anton">Siap cari kaos band favoritmu?</h2><Link className="btn btn-o" href="/katalog">Lihat Katalog</Link></div>
      </section>
    </>
  );
}
