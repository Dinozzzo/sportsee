// En secondes, comme la durée de validité du token (24 h)
const ONE_DAY = 3600 * 24;

// Enregistre le token dans un cookie
export function saveToken(token) {
  document.cookie = `token=${token}; path=/; max-age=${ONE_DAY}; SameSite=Lax`;
}

export function removeToken() {
  document.cookie = "token=; path=/; max-age=0; SameSite=Lax";
}
