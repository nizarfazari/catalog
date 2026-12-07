"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [done, setDone] = useState(false);
  if (done) return <b style={{ fontSize: 16 }}>Terima kasih! Kami kabari rilisan berikutnya.</b>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      <label className="sr" htmlFor="nemail">Alamat email</label>
      <input id="nemail" type="email" required placeholder="email@kamu.com" />
      <button type="submit">Daftar</button>
    </form>
  );
}
