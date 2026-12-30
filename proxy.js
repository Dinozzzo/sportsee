import { NextResponse } from "next/server";

// Redirige vers /login si l'utilisateur n'a pas de token
export function proxy(request) {
  const hasToken = request.cookies.has("token");

  if (!hasToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

// Pages réservées aux utilisateurs connectés
export const config = {
  matcher: ["/dashboard", "/profile"],
};
