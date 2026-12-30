"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { removeToken } from "@/services/auth";

export default function Header() {
  const router = useRouter();

  function disconnect() {
    removeToken();
    router.push("/login");
  }

  return (
    <header>
      <Link href="/">SportSee</Link>
      <nav aria-label="Navigation principale">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/">Coach AI</Link>
        <Link href="/profile">Mon profil</Link>

        <button onClick={disconnect}>Se déconnecter</button>
      </nav>
    </header>
  );
}
