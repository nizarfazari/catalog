import type { Metadata } from "next";
import LoginView from "@/components/LoginView";

export const metadata: Metadata = { title: "Masuk / Daftar" };

export default function LoginPage() {
  return <LoginView />;
}
