import { Suspense } from "react";
import Header from "@/components/Header";
import { FooterMini } from "@/components/Footer";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={null}><Header /></Suspense>
      {children}
      <FooterMini />
    </>
  );
}
