import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { FooterFull } from "@/components/Footer";
import NewsletterForm from "@/components/NewsletterForm";
import { ArrowIcon, DiagIcon, RulerIcon, CheckIcon, TruckIcon } from "@/components/Icons";
import { PRODUCTS, imgSrc } from "@/lib/data";

const GENRES = [
  { name: "ROCK", count: "24 produk", img: "6ed1b22b6767efb76de1c13d108200ab", alt: "Gitar listrik di panggung" },
  { name: "PUNK", count: "18 produk", img: "419ea1f86557f3d3cd78b3d1ffc72847", alt: "Penonton gigs punk" },
  { name: "METAL", count: "21 produk", img: "6d65042bf9962908b7b71ce3e2067575", alt: "Panggung konser metal berkabut" },
  { name: "INDIE", count: "15 produk", img: "2719c3cb5c84fe76d7a901b50a51b37a", alt: "Gigs akustik di kafe" },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <Image src="/img/7d42b502d383f8255a1eb62d9983e96e.jpg" alt="Penonton mengangkat tangan di depan panggung konser" fill priority sizes="100vw" style={{ objectFit: "cover", objectPosition: "70% center" }} />
        <div className="shade" />
        <div className="in">
          <span className="kicker l">TOKO KAOS BAND · KOLEKSI 2026</span>
          <h1 className="anton">Pakai musikmu, bukan cuma didengar.</h1>
          <p>Kaos band dari skena rock, punk, metal, sampai indie. Cari per band atau genre, cek panduan ukuran, lalu pesan dalam tiga langkah.</p>
          <div className="row">
            <Link className="btn btn-o" href="/katalog">Belanja Koleksi <ArrowIcon /></Link>
            <Link className="btn btn-w" href="/katalog?sort=terbaru">Rilisan Terbaru</Link>
          </div>
        </div>
      </section>

      <section className="trust">
        <div className="wrap">
          <div className="it"><span className="ci"><RulerIcon /></span><span><b>Panduan ukuran jelas</b><span>Lebar dada &amp; panjang di tiap produk</span></span></div>
          <div className="it"><span className="ci"><CheckIcon c="#C2410C" s={22} w={2} /></span><span><b>Checkout 3 langkah</b><span>Alamat, pembayaran, konfirmasi</span></span></div>
          <div className="it"><span className="ci"><TruckIcon /></span><span><b>Lacak pesanan</b><span>Nomor resi dikirim via WhatsApp</span></span></div>
        </div>
      </section>

      <section className="wrap sec">
        <div className="sec-head"><h2 className="anton">Belanja per genre</h2><Link className="link-u" href="/katalog">Semua genre</Link></div>
        <div className="grid-g">
          {GENRES.map((g) => (
            <Link key={g.name} className="gt" href={`/katalog?genre=${g.name}`}>
              <Image src={imgSrc(g.img)} alt={g.alt} fill sizes="(max-width: 700px) 100vw, 300px" />
              <span className="sh" />
              <span className="tx">
                <span><span className="n">{g.name}</span><span className="c">{g.count}</span></span>
                <span className="go"><DiagIcon /></span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <div className="sec-head"><h2 className="anton">Rilisan terbaru</h2><Link className="link-u" href="/katalog?sort=terbaru">Lihat semua produk</Link></div>
        <div className="grid-p">{PRODUCTS.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} badge="BARU" />)}</div>
      </section>

      <section className="wrap" id="lookbook" style={{ paddingTop: 80 }}>
        <div className="look">
          <div className="ph"><Image src="/img/3902a594538cc0098d9ece53ac800dd7.jpg" alt="Model memakai kaos Midnight Static Black Tour Tee" fill sizes="(max-width: 900px) 100vw, 640px" style={{ objectFit: "cover", objectPosition: "center 20%" }} /></div>
          <div className="tx">
            <span className="kicker l">LOOKBOOK</span>
            <h2 className="anton">Dari moshpit ke tongkrongan.</h2>
            <p>Potongan regular fit yang nyaman dipakai seharian. Lihat bagaimana tiap kaos terlihat saat dipakai sebelum kamu memilih ukuran.</p>
            <Link className="mini" href="/produk/black-tour">
              <Image src="/img/38618380439f16c4df280d4e837b7956.jpg" alt="" width={72} height={96} />
              <span style={{ flex: 1 }}><span className="a">MIDNIGHT STATIC</span><b>Black Tour Tee</b><span className="p">Rp149.000</span></span>
              <ArrowIcon c="#fff" s={22} />
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 80 }}>
        <div className="sec-head"><h2 className="anton">Paling dicari</h2><Link className="link-u" href="/katalog">Lihat semua produk</Link></div>
        <div className="grid-p">{PRODUCTS.slice(4, 8).map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>

      <section className="wrap" style={{ padding: "80px 24px" }}>
        <div className="news">
          <div style={{ flex: "1 1 380px" }}>
            <h2 className="anton">Jangan ketinggalan rilisan berikutnya</h2>
            <p style={{ margin: "8px 0 0", fontSize: 16 }}>Dapatkan kabar kaos baru dan restock lewat email.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>

      <FooterFull />
    </>
  );
}
