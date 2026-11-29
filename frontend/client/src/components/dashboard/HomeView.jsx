import React from "react";
import { TYPE_LABELS, TYPE_ICONS } from "../../constants/config.js";
import { formatCurrency } from "../../utils/formatters.js";
import { valueForItem, resolveMediaUrl } from "../../utils/productHelpers.js";
import { Icon } from "../common/Icon.jsx";

function ProductMini({ item }) {
  const categoryId = String(item.categoryId);
  const typeMap = { 3: "cars", 4: "moto", 5: "pc", 6: "smartphone" };
  const itemType = typeMap[categoryId] || null;
  const image = resolveMediaUrl(valueForItem(item, "imageUrl"));

  return (
    <article className="mini-product">
      <div className="mini-product-image">
        {image ? (
          <img src={image} alt="" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} />
        ) : (
          <Icon name={TYPE_ICONS[itemType] || "box"} size={24} />
        )}
      </div>
      <div className="mini-product-copy">
        <strong>{item.name || "Prodotto senza nome"}</strong>
        <span>{TYPE_LABELS[itemType] || item.categoryName || "Prodotto"}</span>
      </div>
      <strong className="mini-product-price">{formatCurrency(item.price)}</strong>
    </article>
  );
}

export function HomeView({ items = [], username, onNavigate }) {
  const totalValue = items.reduce((sum, item) => sum + Number(item.price || 0), 0);
  const recent = [...items].slice(-4).reverse();

  return (
    <section className="app-view home-view" aria-labelledby="homeViewTitle">
      <div className="home-intro">
        <div>
          <span className="section-kicker">PANORAMICA</span>
          <h2 id="homeViewTitle">Ciao {username || ""}. Da dove vuoi partire?</h2>
          <p>Il tuo archivio contiene i prodotti che hai scelto di tenere sotto controllo.</p>
        </div>
        <button className="button primary" type="button" onClick={() => onNavigate("products", true)}>
          <Icon name="plus" size={18} />
          Aggiungi prodotto
        </button>
      </div>

      <div className="home-stats" aria-label="Riepilogo archivio">
        <article className="stat-card">
          <span className="stat-label">Prodotti salvati</span>
          <strong>{items.length}</strong>
          <span className="stat-note">Nel tuo archivio personale</span>
        </article>
        <article className="stat-card">
          <span className="stat-label">Valore totale</span>
          <strong>{formatCurrency(totalValue)}</strong>
          <span className="stat-note">Somma dei prezzi disponibili</span>
        </article>
        <article className="stat-card stat-card-accent">
          <span className="stat-label">Confronto</span>
          <strong>{onNavigate ? "Pronto" : "—"}</strong>
          <span className="stat-note">Seleziona più prodotti quando vuoi</span>
        </article>
      </div>

      <div className="home-grid">
        <section className="home-panel home-panel-large">
          <div className="panel-title-row">
            <div>
              <span className="section-kicker">ULTIMI PRODOTTI</span>
              <h3>Dal tuo archivio</h3>
            </div>
            <button className="text-button" type="button" onClick={() => onNavigate("products")}>
              Vedi tutto <Icon name="arrowRight" size={16} />
            </button>
          </div>

          {recent.length > 0 ? (
            <div className="mini-product-list">
              {recent.map((item) => <ProductMini key={item.id} item={item} />)}
            </div>
          ) : (
            <div className="empty-state compact-empty">
              <div className="empty-icon"><Icon name="box" size={24} /></div>
              <strong>Il tuo archivio è vuoto</strong>
              <p>Aggiungi il primo prodotto per iniziare a costruire confronti.</p>
              <button className="button secondary" type="button" onClick={() => onNavigate("products", true)}>
                Aggiungi il primo prodotto
              </button>
            </div>
          )}
        </section>

        <section className="home-panel home-panel-side">
          <span className="section-kicker">COME FUNZIONA</span>
          <h3>Tre passaggi, senza complicazioni.</h3>
          <div className="how-list">
            <div><span>01</span><p><strong>Salva</strong><br />un prodotto con i dati che ti servono.</p></div>
            <div><span>02</span><p><strong>Organizza</strong><br />le caratteristiche per categoria.</p></div>
            <div><span>03</span><p><strong>Confronta</strong><br />più alternative nella stessa tabella.</p></div>
          </div>
          <button className="button secondary full-button" type="button" onClick={() => onNavigate("compare")}>
            Vai al confronto <Icon name="arrowRight" size={16} />
          </button>
        </section>
      </div>
    </section>
  );
}
