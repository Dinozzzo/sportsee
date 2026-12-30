// Connecte l'utilisateur et renvoie son token et son userId
export async function login(username, password) {
  const response = await fetch("http://localhost:8000/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  // fetch ne lance pas d'erreur pour un code 400 ou 401
  if (!response.ok) {
    throw new Error("Impossible de se connecter.");
  }

  return response.json();
}
