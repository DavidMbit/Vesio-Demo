import React from "react";
import { Icon } from "../common/Icon.jsx";

const rows = [
  ["CPU", "Intel Core i7-13620H", "AMD Ryzen 7 7745HX"],
  ["GPU", "NVIDIA GeForce RTX 4060", "NVIDIA GeForce RTX 4070"],
  ["RAM", "16 GB DDR5", "16 GB DDR5"],
  ["Storage", "1 TB SSD NVMe", "1 TB SSD NVMe"],
  ["Display", "15.6\" Full HD · 144 Hz", "15.6\" QHD · 165 Hz"]
];

export function ComparisonDemo() {
  return (
    <div className="hero-preview-wrap" aria-label="Anteprima della tabella di confronto">
      <div className="preview-note-arrow"><span>Stessa domanda.</span><strong>Dati diversi.</strong><small>Vesio li mette a confronto.</small></div>
      <section className="hero-preview">
        <div className="preview-topbar">
          <span><i /> <i /> <i /></span>
          <strong>Anteprima · Confronta</strong>
        </div>
        <div className="preview-heading">
          <div><span>CONFRONTO PC</span><h2>Le differenze, in una vista.</h2></div>
          <span className="preview-count">2 prodotti</span>
        </div>

        <div className="preview-products">
          <article className="preview-product">
            <div className="preview-laptop laptop-dark"><span /></div>
            <span className="preview-type">PC</span>
            <h3>MSI Katana 15 B13VFK</h3>
            <strong>€ 1.099,00</strong>
          </article>
          <div className="preview-vs">VS</div>
          <article className="preview-product">
            <div className="preview-laptop laptop-light"><span /></div>
            <span className="preview-type">PC</span>
            <h3>Lenovo Legion 5 15ARP8</h3>
            <strong>€ 1.199,00</strong>
          </article>
        </div>

        <div className="preview-table">
          <div className="preview-table-head"><span>Caratteristica</span><span>MSI</span><span>Lenovo</span></div>
          {rows.map(([label, left, right]) => (
            <div className="preview-table-row" key={label}><span>{label}</span><span>{left}</span><span>{right}</span></div>
          ))}
        </div>
        <div className="preview-caption"><Icon name="check" size={15} /> Solo dati realmente presenti nell'archivio</div>
      </section>
    </div>
  );
}
