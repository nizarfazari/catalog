"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BackIcon, CheckIcon } from "./Icons";

export default function LoginView() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "reg">("login");
  const [showPw, setShowPw] = useState(false);
  const login = mode === "login";

  return (
    <div className="lg">
      <div className="side">
        <Image src="/img/7d42b502d383f8255a1eb62d9983e96e.jpg" alt="" fill priority sizes="50vw" style={{ objectFit: "cover", objectPosition: "75% center" }} />
        <div className="shade" />
        <div className="in">
          <Link className="logo" href="/">COZY STUFF</Link>
          <div>
            <h2 className="anton">Satu akun untuk semua merch favoritmu.</h2>
            <ul>
              <li><CheckIcon />Simpan kaos incaran di Favorit</li>
              <li><CheckIcon />Alamat tersimpan, checkout lebih cepat</li>
              <li><CheckIcon />Lacak status dan riwayat pesanan</li>
            </ul>
          </div>
        </div>
      </div>

      <main>
        <div className="box">
          <Link className="back" href="/"><BackIcon c="#5A5852" s={16} />Kembali ke toko</Link>
          <div>
            <h1 className="anton">{login ? "Masuk" : "Buat akun"}</h1>
            <p style={{ margin: "6px 0 0", fontSize: 15, color: "#5A5852" }}>{login ? "Selamat datang kembali di Cozy Stuff." : "Daftar gratis, hanya butuh satu menit."}</p>
          </div>

          <div className="seg" role="tablist" aria-label="Masuk atau daftar">
            <button type="button" role="tab" aria-selected={login} onClick={() => setMode("login")}>Masuk</button>
            <button type="button" role="tab" aria-selected={!login} onClick={() => setMode("reg")}>Daftar</button>
          </div>

          {/* Demo frontend: belum ada autentikasi, submit hanya kembali ke beranda */}
          <form onSubmit={(e) => { e.preventDefault(); router.push("/"); }}>
            {!login && <label className="f">Nama lengkap<input type="text" autoComplete="name" placeholder="Nama kamu" /></label>}
            <label className="f">Email<input type="email" required autoComplete="email" placeholder="email@kamu.com" /></label>
            {!login && <label className="f">Nomor WhatsApp<input type="tel" autoComplete="tel" placeholder="08xx xxxx xxxx" /></label>}
            <label className="f">Kata sandi
              <span className="pw">
                <input type={showPw ? "text" : "password"} required minLength={8} autoComplete={login ? "current-password" : "new-password"} placeholder="Minimal 8 karakter" />
                <button type="button" aria-label={showPw ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"} onClick={() => setShowPw(!showPw)}>{showPw ? "Sembunyi" : "Lihat"}</button>
              </span>
            </label>
            {login ? (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 14 }}>
                <label className="chk" style={{ minHeight: 32 }}><input type="checkbox" />Ingat saya</label>
                <Link href="/login" style={{ fontWeight: 600, textDecoration: "underline" }}>Lupa kata sandi?</Link>
              </div>
            ) : (
              <label className="chk" style={{ alignItems: "flex-start", fontSize: 14, lineHeight: 1.5, color: "#4A4843" }}>
                <input type="checkbox" required style={{ marginTop: 2 }} />Saya setuju dengan Syarat &amp; Ketentuan serta Kebijakan Privasi Cozy Stuff.
              </label>
            )}
            <button className="btn btn-d" type="submit" style={{ borderRadius: 4 }}>{login ? "Masuk" : "Daftar Sekarang"}</button>
          </form>

          <div className="or"><i />atau<i /></div>
          <Link className="btn btn-line" href="/checkout" style={{ borderRadius: 4 }}>Lanjut belanja sebagai tamu</Link>
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: "#5A5852", textAlign: "center" }}>
            Tanpa akun pun kamu tetap bisa checkout. Akun hanya membantu menyimpan favorit dan riwayat pesanan.
          </p>
        </div>
      </main>
    </div>
  );
}
