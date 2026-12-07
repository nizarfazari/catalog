import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import CatalogView from "@/components/CatalogView";

export const metadata: Metadata = { title: "Katalog" };

export default function KatalogPage() {
  return (
    <>
      <section className="phero">
        <Image src="/img/6d65042bf9962908b7b71ce3e2067575.jpg" alt="" fill priority sizes="100vw" style={{ objectFit: "cover", objectPosition: "center 40%" }} />
        <div className="shade" />
        <div className="in">
          <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Beranda</Link> / <b>Katalog</b></nav>
          <h1 className="anton">Katalog kaos band</h1>
          <p>Merch dari band rock, punk, metal, dan indie pilihan.</p>
        </div>
      </section>
      <Suspense fallback={<main className="pg" />}>
        <CatalogView />
      </Suspense>
    </>
  );
}
