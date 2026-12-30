import Link from "next/link";

export default function Header() {
  return (
    <header>
      <Link href="/">SportSee</Link>
      <nav aria-label="Navigation principale">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/">Coach AI</Link>
        <Link href="/profile">Mon profil</Link>
        <button>Se déconnecter</button>
      </nav>
    </header>
  );
}
