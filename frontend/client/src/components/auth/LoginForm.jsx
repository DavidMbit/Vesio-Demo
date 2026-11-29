import React, { useState } from "react";
import { Icon } from "../common/Icon.jsx";

export function LoginForm({ onLogin, onSwitchToRegister, isLoading = false }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const submit = (event) => {
    event.preventDefault();
    if (!username.trim() || !password) return;
    onLogin(username.trim(), password);
  };

  return (
    <form className="auth-form" onSubmit={submit}>
      <label className="field"><span>Username</span><input name="username" autoComplete="username" placeholder="es. davide" value={username} onChange={(event) => setUsername(event.target.value)} disabled={isLoading} required /></label>
      <label className="field"><span>Password</span>
        <div className="password-field">
          <input name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="La tua password" value={password} onChange={(event) => setPassword(event.target.value)} disabled={isLoading} required />
          <button className="password-toggle" type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Nascondi password" : "Mostra password"}>
            <Icon name={showPassword ? "close" : "image"} size={16} />
          </button>
        </div>
      </label>
      <div className="auth-actions">
        <button className="button primary full-button" type="submit" disabled={isLoading}>{isLoading ? "Accesso in corso..." : "Accedi"}<Icon name="arrowRight" size={17} /></button>
        <button className="button secondary full-button" type="button" onClick={onSwitchToRegister} disabled={isLoading}>Crea un account</button>
      </div>
    </form>
  );
}
