import React, { useState } from "react";
import { LoginForm } from "./LoginForm.jsx";
import { RegisterForm } from "./RegisterForm.jsx";
import { StatusMessage } from "../common/StatusMessage.jsx";

export function AuthSection({ onLogin, onRegister, statusMessage = "", statusType = "", isLoading = false }) {
  const [mode, setMode] = useState("login");

  return (
    <section className="auth-section" id="authPanel" aria-labelledby="authTitle">
      <div className="auth-copy">
        <span className="hero-kicker">IL TUO ARCHIVIO PERSONALE</span>
        <h2 id="overview">Porta ordine nelle scelte che stai valutando.</h2>
        <p>Un unico spazio per conservare i prodotti, aggiornare i dettagli e costruire confronti a partire dai dati che hai davvero salvato.</p>
        <div className="auth-process">
          <div><span>01</span><strong>Salva un prodotto</strong><small>Nome, categoria, prezzo, URL, note e caratteristiche.</small></div>
          <div><span>02</span><strong>Gestiscilo nel tempo</strong><small>Modifica o elimina i dati direttamente dal tuo archivio.</small></div>
          <div><span>03</span><strong>Confronta le alternative</strong><small>Seleziona più prodotti e leggili in una matrice.</small></div>
        </div>
      </div>

      <div className="auth-card">
        <div className="auth-card-header">
          <div className="auth-tabs" role="tablist" aria-label="Autenticazione">
            <button type="button" className={mode === "login" ? "active" : ""} onClick={() => setMode("login")} role="tab" aria-selected={mode === "login"}>Accedi</button>
            <button type="button" className={mode === "register" ? "active" : ""} onClick={() => setMode("register")} role="tab" aria-selected={mode === "register"}>Crea account</button>
          </div>
          <span className="section-kicker">ACCESSO VESIO</span>
          <h3 id="authTitle">{mode === "login" ? "Bentornato." : "Crea il tuo account."}</h3>
          <p>{mode === "login" ? "Accedi per ritrovare il tuo archivio personale." : "Username, email e password. Il resto è nell'app."}</p>
        </div>

        <StatusMessage message={statusMessage} type={statusType} />

        {mode === "login" ? (
          <LoginForm onLogin={onLogin} onSwitchToRegister={() => setMode("register")} isLoading={isLoading} />
        ) : (
          <RegisterForm
            onRegister={async (username, email, password) => {
              const success = await onRegister(username, email, password);
              if (success) setMode("login");
            }}
            onCancel={() => setMode("login")}
            isLoading={isLoading}
          />
        )}
      </div>
    </section>
  );
}
