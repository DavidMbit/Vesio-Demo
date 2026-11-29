import React from "react";
import { BrandIcon } from "../../assets/BrandIcon.jsx";

export function Footer() {
  return (
    <footer className="public-footer">
      <div className="footer-brand">
        <a className="brand" href="#top"><BrandIcon /><span>Vesio</span></a>
        <p>Salva. Confronta. Scegli meglio.</p>
      </div>
      <div className="footer-links">
        <a href="#overview">Come funziona</a>
        <a href="#authPanel">Accedi</a>
      </div>
      <span className="footer-copy">© 2026 Vesio.</span>
    </footer>
  );
}
