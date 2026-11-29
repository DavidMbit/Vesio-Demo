import React from "react";
import { Icon } from "../common/Icon.jsx";
import { ComparisonDemo } from "./ComparisonDemo.jsx";

export function HeroSection() {
  return (
    <section className="landing-hero" id="top" aria-labelledby="heroTitle">
      <div className="hero-copy">
        <span className="hero-kicker">DECISIONI PIÙ SEMPLICI, DATI PIÙ CHIARI</span>
        <h1 id="heroTitle">Salva.<br /><span>Confronta. Scegli meglio.</span></h1>
        <p>
          Vesio ti aiuta a raccogliere i prodotti che stai valutando, organizzare le caratteristiche importanti e confrontare più alternative partendo dai dati del tuo archivio.
        </p>
        <div className="hero-actions">
          <a className="button primary large-button" href="#authPanel">Inizia ora <Icon name="arrowRight" size={17} /></a>
          <a className="hero-secondary-link" href="#authPanel">Vai al tuo spazio <Icon name="arrowRight" size={16} /></a>
        </div>
        <div className="hero-points" aria-label="Funzionalità principali">
          <div><span><Icon name="bookmark" size={18} /></span><p><strong>Salva</strong><small>URL, note e caratteristiche</small></p></div>
          <div><span><Icon name="box" size={18} /></span><p><strong>Organizza</strong><small>Per le categorie disponibili</small></p></div>
          <div><span><Icon name="scale" size={18} /></span><p><strong>Confronta</strong><small>Più prodotti nella stessa vista</small></p></div>
        </div>
      </div>

      <ComparisonDemo />
    </section>
  );
}
