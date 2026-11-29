import React, { useRef } from "react";
import { ProductCard } from "./ProductCard.jsx";
import { ProductForm } from "./ProductForm.jsx";

export function ProductsView({
  items = [],
  formVersion = 0,
  editingItem = null,
  onSaveItem,
  onCancelEdit,
  onStartEdit,
  onDeleteItem,
  onNewProduct,
  onExtractItem,
  statusMessage = "",
  statusType = "",
  isSaving = false
}) {
  const formPanelRef = useRef(null);

  const scrollToForm = () => {
    requestAnimationFrame(() => formPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const handleAddNew = () => {
    onNewProduct();
    scrollToForm();
  };

  return (
    <section id="productsView" className="app-view" aria-labelledby="productsViewTitle">
      <div className="view-heading products-heading">
        <div>
          <span className="section-kicker">ARCHIVIO PERSONALE</span>
          <h2 id="productsViewTitle">I miei prodotti</h2>
          <p>{items.length === 0 ? "Nessun prodotto salvato." : `${items.length} ${items.length === 1 ? "prodotto salvato" : "prodotti salvati"}.`}</p>
        </div>
        <button className="button primary" type="button" onClick={handleAddNew}>
          ＋ Aggiungi prodotto
        </button>
      </div>

      <div ref={formPanelRef} className="form-anchor">
        <ProductForm
          key={`${editingItem ? `edit-${editingItem.id}` : "new"}-${formVersion}`}
          editingItem={editingItem}
          onSave={onSaveItem}
          onCancelEdit={onCancelEdit}
          onExtractItem={onExtractItem}
          statusMessage={statusMessage}
          statusType={statusType}
          isSaving={isSaving}
        />
      </div>

      <section className="records-section" aria-labelledby="recordsTitle">
        <div className="records-heading">
          <div>
            <span className="section-kicker">PRODOTTI SALVATI</span>
            <h3 id="recordsTitle">Il tuo archivio</h3>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon"><span>V</span></div>
            <strong>Ancora nessun prodotto</strong>
            <p>Inserisci il primo elemento nel modulo qui sopra. I dati verranno caricati dal tuo account.</p>
            <button className="button primary" type="button" onClick={handleAddNew}>Aggiungi prodotto</button>
          </div>
        ) : (
          <div id="recordsGrid" className="card-grid">
            {items.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onEdit={(target) => {
                  onStartEdit(target);
                  scrollToForm();
                }}
                onDelete={onDeleteItem}
              />
            ))}
          </div>
        )}
      </section>
    </section>
  );
}
