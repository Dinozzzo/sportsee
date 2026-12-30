import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>404 - Cette page n'existe pas.</h1>
      <Link href="/">Retourner à l'accueil</Link>
    </>
  );
}
