"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";
import { COLORS, PRODUCTS, SIZE_LIST, sizesOf, titleCase } from "@/lib/data";

const GENRES = ["SEMUA", "ROCK", "PUNK", "METAL", "INDIE"] as const;

export default function CatalogView() {
  const qs = useSearchParams();
  const [genre, setGenre] = useState<string>((qs.get("genre") ?? "SEMUA").toUpperCase());
  const [size, setSize] = useState("");
  const [colors, setColors] = useState<string[]>([]);
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [sort, setSort] = useState(qs.get("sort") ?? "terbaru");
  const [q, setQ] = useState((qs.get("q") ?? "").toLowerCase());

  const list = useMemo(() => {
    const l = PRODUCTS.filter(
      (p) =>
        (genre === "SEMUA" || p.genre === genre) &&
        (!size || sizesOf(p).includes(size)) &&
        (!colors.length || colors.includes(p.color)) &&
        (!min || p.price >= +min) &&
        (!max || p.price <= +max) &&
        (!q || (p.band + " " + p.name).toLowerCase().includes(q)),
    );
    if (sort === "murah") l.sort((a, b) => a.price - b.price);
    if (sort === "mahal") l.sort((a, b) => b.price - a.price);
    if (sort === "laris") l.sort((a, b) => Number(!!b.low) - Number(!!a.low));
    return l;
  }, [genre, size, colors, min, max, sort, q]);

  const reset = () => { setGenre("SEMUA"); setSize(""); setColors([]); setMin(""); setMax(""); setQ(""); };

  return (
    <main className="pg">
      <div className="bar">
        <div className="tabs" role="tablist" aria-label="Filter genre">
          {GENRES.map((g) => (
            <button key={g} type="button" role="tab" className="tab" aria-selected={g === genre} onClick={() => setGenre(g)}>
              {g === "SEMUA" ? "Semua genre" : titleCase(g)}
            </button>
          ))}
        </div>
        <div className="sortbox">
          <span style={{ color: "#5A5852" }}>{list.length} produk</span>
          <label>Urutkan
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="terbaru">Terbaru</option>
              <option value="murah">Harga terendah</option>
              <option value="mahal">Harga tertinggi</option>
              <option value="laris">Paling laris</option>
            </select>
          </label>
        </div>
      </div>

      <div className="cols">
        <aside className="filters" aria-label="Filter produk">
          <fieldset>
            <legend>UKURAN</legend>
            <div className="sizes">
              {SIZE_LIST.map((s) => (
                <button key={s} type="button" className="sz" aria-pressed={s === size} onClick={() => setSize(size === s ? "" : s)}>{s}</button>
              ))}
            </div>
          </fieldset>
          <fieldset style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <legend>WARNA KAOS</legend>
            {Object.entries(COLORS).map(([name, hex]) => (
              <label key={name} className="chk">
                <input type="checkbox" checked={colors.includes(name)} onChange={(e) => setColors(e.target.checked ? [...colors, name] : colors.filter((c) => c !== name))} />
                <span className="dot" style={{ background: hex }} />{name}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>RENTANG HARGA</legend>
            <div className="prange">
              <input type="number" step={10000} min={0} placeholder="100000" aria-label="Harga minimum (Rp)" value={min} onChange={(e) => setMin(e.target.value)} />
              <span aria-hidden="true">–</span>
              <input type="number" step={10000} min={0} placeholder="200000" aria-label="Harga maksimum (Rp)" value={max} onChange={(e) => setMax(e.target.value)} />
            </div>
          </fieldset>
          <button className="reset" type="button" onClick={reset}>Reset filter</button>
        </aside>

        <section className="list" aria-label="Daftar produk">
          <div className="grid-k">{list.map((p) => <ProductCard key={p.id} p={p} badge={p.genre} />)}</div>
          {list.length > 0 && (
            <nav className="pager" aria-label="Halaman">
              <a href="#" aria-current="page" onClick={(e) => e.preventDefault()}>1</a>
              <a href="#" onClick={(e) => e.preventDefault()}>2</a>
              <a href="#" onClick={(e) => e.preventDefault()}>3</a>
              <a href="#" aria-label="Halaman berikutnya" onClick={(e) => e.preventDefault()}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#141414" strokeWidth="2" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
              </a>
            </nav>
          )}
          {list.length === 0 && (
            <div className="empty">
              <b style={{ fontSize: 18 }}>Tidak ada kaos yang cocok</b>
              <button className="reset" style={{ padding: "0 20px" }} type="button" onClick={reset}>Reset filter</button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
