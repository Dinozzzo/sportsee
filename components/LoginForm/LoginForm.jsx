"use client";

import { useState } from "react";
import { login } from "@/services/api";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const loginInfo = await login(username, password);
      console.log(loginInfo);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="username">Adresse email</label>
      <input type="text" id="username" name="username" value={username} onChange={(e) => setUsername(e.target.value)} />

      <label htmlFor="password">Mot de passe</label>
      <input type="password" id="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} />

      {error && <p role="alert">{error}</p>}
      <button type="submit">Se connecter</button>
    </form>
  );
}
