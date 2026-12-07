import Image from "next/image";
import Link from "next/link";
import { imgSrc, rp, type Product } from "@/lib/data";

export default function ProductCard({ p, badge, showSizes = true }: { p: Product; badge?: string; showSizes?: boolean }) {
  return (
    <Link className="pc" href={`/produk/${p.id}`}>
      <div className="im">
        <Image src={imgSrc(p.img)} alt={`Kaos ${p.name} dari ${p.band}`} fill sizes="(max-width: 700px) 50vw, 300px" />
        {badge && <span className={`tag ${badge === "BARU" ? "new" : ""}`}>{badge}</span>}
      </div>
      <div>
        <div className="band">{p.band}</div>
        <div className="nm">{p.name}</div>
        <div className="pr">
          <b>{rp(p.price)}</b>
          {showSizes && <span>{p.sizes}</span>}
        </div>
      </div>
    </Link>
  );
}
