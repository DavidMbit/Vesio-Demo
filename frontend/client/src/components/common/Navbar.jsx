import React from "react";
import { BrandIcon } from "../../assets/BrandIcon.jsx";
import { Icon } from "./Icon.jsx";

export function Navbar({ isDark, onToggleTheme }) {
  return (
    <header className="public-header">
      <a className="brand" href="#top" aria-label="Vesio home">
        <BrandIcon />
        <span>Vesio</span>
      </a>

      <nav className="public-nav" aria-label="Navigazione principale">
        <a href="#overview">Come funziona</a>
        <a href="#authPanel">Accedi</a>
      </nav>

      <div className="public-actions">
        <button
          className="icon-button"
          type="button"
          aria-label={isDark ? "Attiva modalità chiara" : "Attiva modalità notte"}
          aria-pressed={isDark}
          onClick={onToggleTheme}
        >
          <Icon name={isDark ? "sun" : "moon"} size={18} />
        </button>
        <a className="public-login" href="#authPanel">Accedi</a>
        <a className="button primary" href="#authPanel">Inizia ora <Icon name="arrowRight" size={16} /></a>
      </div>

      <details className="mobile-menu-details">
        <summary aria-label="Apri menu"><Icon name="menu" size={20} /></summary>
        <div className="mobile-menu">
          <a href="#overview">Come funziona</a>
          <a href="#authPanel">Accedi</a>
          <button type="button" onClick={onToggleTheme}>{isDark ? "Modalità chiara" : "Modalità notte"}</button>
        </div>
      </details>
    </header>
  );
}
