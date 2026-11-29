import React, { useState } from "react";
import { Icon } from "../common/Icon.jsx";

export function RegisterForm({ onRegister, onCancel, isLoading = false }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState("");

  const submit = (event) => {
    event.preventDefault();
    setLocalError("");
    if (!username.trim() || !email.trim() || !password) return;
    if (password.length < 8 || !/\d/.test(password) || !/[^A-Za-z0-9]/.test(password) || !/[A-Z]/.test(password)) {
      setLocalError("La password deve contenere almeno 8 caratteri, un carattere maiuscolo. un numero e un carattere speciale.");
      return;
    }
    onRegister(username.trim(), email.trim(), password);
  };

  return (
    <form className="auth-form" onSubmit={submit}>
      <label className="field"><span>Username</span><input autoComplete="username" placeholder="Scegli un username" value={username} onChange={(event) => setUsername(event.target.value)} disabled={isLoading} required /></label>
      <label className="field"><span>Email</span><input type="email" autoComplete="email" placeholder="nome@email.it" value={email} onChange={(event) => setEmail(event.target.value)} disabled={isLoading} required /></label>
      <label className="field"><span>Password</span><input type="password" autoComplete="new-password" placeholder="Crea una password" value={password} onChange={(event) => setPassword(event.target.value)} disabled={isLoading} required /></label>
      <p className="form-hint">Almeno 8 caratteri, un numero e un carattere speciale.</p>
      {localError && <div className="inline-error"><Icon name="close" size={15} />{localError}</div>}
      <div className="auth-actions">
        <button className="button primary full-button" type="submit" disabled={isLoading}>{isLoading ? "Creazione in corso..." : "Crea account"}<Icon name="arrowRight" size={17} /></button>
        <button className="button secondary full-button" type="button" onClick={onCancel} disabled={isLoading}>Torna al login</button>
      </div>
    </form>
  );
}
