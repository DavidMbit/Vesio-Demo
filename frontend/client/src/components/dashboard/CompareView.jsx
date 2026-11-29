import React, { useState } from "react";
import { TYPE_LABELS, getTypeFromCategoryId } from "../../constants/config.js";
import { valueForItem } from "../../utils/productHelpers.js";
import { ComparisonTable } from "./ComparisonTable.jsx";
import { StatusMessage } from "../common/StatusMessage.jsx";

export function CompareView({
  items = [],
  compareSelection = [],
  onSelectionChange,
  onClearSelection
}) {
  const [showTable, setShowTable] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState("");
  const [category, setCategory] = useState("");
  const categories = [...new Set(items.map((item) => getTypeFromCategoryId(item.categoryId)).filter(Boolean))];
  const visibleItems = category ? items.filter((item) => getTypeFromCategoryId(item.categoryId) === category) : items;

  const handleCategoryChange = (nextCategory) => {
    setCategory(nextCategory);
    setShowTable(false);
    setStatusMessage("");
    setStatusType("");
    onClearSelection();
  };

  const selectedSet = new Set(compareSelection.map(String));
  const count = selectedSet.size;
  const countText = `${count} selezionat${count === 1 ? "o" : "i"}`;

  const handleToggle = (id) => {
    setShowTable(false);
    const idStr = String(id);
    const next = new Set(selectedSet);
    if (next.has(idStr)) {
      next.delete(idStr);
    } else {
      const itemToAdd = items.find((item) => String(item.id) === idStr);
      const selectedCategory = items.find((item) => next.has(String(item.id)));
      if (selectedCategory && getTypeFromCategoryId(selectedCategory.categoryId) !== getTypeFromCategoryId(itemToAdd?.categoryId)) {
        setStatusMessage("Puoi confrontare solo prodotti della stessa categoria.");
        setStatusType("error");
        return;
      }
      next.add(idStr);
    }
    onSelectionChange(Array.from(next));
    setStatusMessage("");
  };

  const handleCompare = () => {
    if (count < 2) {
      setStatusMessage("Seleziona almeno due prodotti.");
      setStatusType("error");
      return;
    }
    setShowTable(true);
    setStatusMessage("Confronto aggiornato con i prodotti selezionati.");
    setStatusType("ok");
  };

  const handleClear = () => {
    setShowTable(false);
    setStatusMessage("");
    setStatusType("");
    onClearSelection();
  };

  const selectedItems = items.filter((item) => selectedSet.has(String(item.id)));

  return (
    <section id="compareView" className="app-view" aria-labelledby="compareTitle">
      <div className="view-heading">
        <div>
          <span className="eyebrow">CONFRONTO DINAMICO</span>
          <h3 id="compareTitle">Confronta prodotti</h3>
          <p>Seleziona due o più prodotti realmente salvati nel tuo account.</p>
        </div>
        <span id="compareSelectionCount" className="selection-badge">
          {countText}
        </span>
      </div>

      <section className="panel-surface compare-picker">
        <div className="section-heading">
          <div className="heading-icon blue-icon" aria-hidden="true">✓</div>
          <div>
            <h3>Quali prodotti vuoi confrontare?</h3>
            <p>Puoi selezionare tutti i prodotti che vuoi.</p>
          </div>
        </div>

        <label className="compare-category-filter">
          Categoria da confrontare
          <select value={category} onChange={(event) => handleCategoryChange(event.target.value)}>
            <option value="">Tutte le categorie</option>
            {categories.map((type) => <option key={type} value={type}>{TYPE_LABELS[type] || type}</option>)}
          </select>
        </label>

        <div id="compareSelectionList" className="compare-selection-list">
          {visibleItems.length === 0 ? (
            <p className="subcopy">Non ci sono ancora prodotti salvati da confrontare.</p>
          ) : (
            visibleItems.map((item) => {
              const type = getTypeFromCategoryId(item.categoryId);
              const brand = valueForItem(item, "brand");
              const isChecked = selectedSet.has(String(item.id));

              return (
                <label key={item.id} className="compare-option">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggle(item.id)}
                  />
                  <span>
                    <strong>{item.name || "Prodotto senza nome"}</strong>
                    <small>
                      {[brand, TYPE_LABELS[type] || "Prodotto"].filter(Boolean).join(" · ")}
                    </small>
                  </span>
                </label>
              );
            })
          )}
        </div>

        <div className="button-row">
          <button
            id="compareSelectedButton"
            className="primary"
            type="button"
            disabled={count < 2}
            onClick={handleCompare}
          >
            Confronta selezionati <span aria-hidden="true">→</span>
          </button>
          <button
            id="clearCompareButton"
            className="secondary"
            type="button"
            onClick={handleClear}
          >
            Azzera selezione
          </button>
        </div>

        <StatusMessage message={statusMessage} type={statusType} />
      </section>

      {showTable && <ComparisonTable items={selectedItems} />}
    </section>
  );
}
