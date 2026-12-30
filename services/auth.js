const ONE_DAY = 3600 * 24;

export function saveToken(token) {
  document.cookie = `token=${token}; path=/; max-age=${ONE_DAY}; SameSite=Lax`;
}
