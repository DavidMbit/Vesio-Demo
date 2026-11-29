import React from "react";
import { Icon } from "../common/Icon.jsx";
import { BrandIcon } from "../../assets/BrandIcon.jsx";

const TITLES = {
  home: ["Home", "Una panoramica essenziale del tuo archivio."],
  products: ["I miei prodotti", "Tutti gli elementi salvati nel tuo account."],
  compare: ["Confronta", "Metti più prodotti a confronto usando i dati salvati."]
};

export function DashboardHeader({ username, isDark, onToggleTheme, onLogout, activeView, onNewProduct }) {
  const [title, description] = TITLES[activeView] || TITLES.home;

  return (
    <header className="dashboard-header">
      <div className="mobile-brand">
        <BrandIcon />
        <span>Vesio</span>
      </div>

      <div className="dashboard-context">
        <span className="breadcrumb">Il tuo spazio / {title}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      <div className="dashboard-toolbar">
        {activeView === "products" && (
          <button className="button primary compact-action" type="button" onClick={onNewProduct}>
            <Icon name="plus" size={18} />
            Aggiungi
          </button>
        )}
        <button
          className="icon-button"
          type="button"
          aria-label={isDark ? "Attiva modalità chiara" : "Attiva modalità notte"}
          aria-pressed={isDark}
          onClick={onToggleTheme}
        >
          <Icon name={isDark ? "sun" : "moon"} size={18} />
        </button>
        <div className="user-menu" title="Account personale">
          <span className="avatar" aria-hidden="true">{(username || "U").slice(0, 1).toUpperCase()}</span>
          <span className="user-menu-copy">
            <strong>{username || "Utente"}</strong>
            <small>Account</small>
          </span>
          <Icon name="chevronDown" size={17} className="user-chevron" />
        </div>
        <button className="icon-button logout-desktop" type="button" onClick={onLogout} aria-label="Esci">
          <Icon name="logout" size={18} />
        </button>
      </div>
    </header>
  );
}
