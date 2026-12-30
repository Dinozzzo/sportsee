import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <p>©Sportsee Tous droits réservés </p>
      <nav aria-label="Navigation secondaire">
        <Link href="/">Conditions générales</Link>
        <Link href="/">Contact</Link>
      </nav>
    </footer>
  );
}
