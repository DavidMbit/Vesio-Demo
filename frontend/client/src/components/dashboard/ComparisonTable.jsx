import React from "react";
import { TYPE_LABELS, getTypeFromCategoryId } from "../../constants/config.js";
import { FIELD_MAP } from "../../constants/fieldMap.js";
import { displayValueForItem, valueForItem } from "../../utils/productHelpers.js";
import { Icon } from "../common/Icon.jsx";

export function ComparisonTable({ items = [], onlyDifferences = false }) {
  if (items.length < 2) return null;

  const baseFields = [
    { key: "category", label: "Categoria" },
    { key: "brand", label: "Marca" },
    { key: "model", label: "Modello" },
    { key: "price", label: "Prezzo" },
    { key: "condition", label: "Condizione" }
  ];
  const fields = [...baseFields];
  const added = new Set(fields.map((field) => field.key));

  items.forEach((item) => {
    const type = getTypeFromCategoryId(item.categoryId);
    (FIELD_MAP[type] || []).forEach((field) => {
      if (!added.has(field.key)) {
        added.add(field.key);
        fields.push({ key: field.key, label: field.label });
      }
    });
  });

  const rows = fields
    .map((field) => {
      const values = items.map((item) => {
        if (field.key === "category") return item.categoryName || TYPE_LABELS[getTypeFromCategoryId(item.categoryId)] || "—";
        if (field.key === "condition") return item.condition || "—";
        return displayValueForItem(item, field.key);
      });
      return { ...field, values };
    })
    .filter(({ key, values }) => {
      if (key === "category") return true;
      const hasData = values.some((value) => value !== "—");
      if (!hasData) return false;
      if (!onlyDifferences) return true;
      return new Set(values).size > 1;
    });

  return (
    <div className="comparison-table-wrap">
      <table id="comparisonTable">
        <thead>
          <tr>
            <th className="characteristic-head">Caratteristica</th>
            {items.map((item) => {
              const type = getTypeFromCategoryId(item.categoryId);
              return (
                <th key={item.id}>
                  <div className="table-product-head">
                    <div className="table-product-mark"><Icon name="box" size={17} /></div>
                    <div>
                      <strong>{item.name || "Prodotto"}</strong>
                      <span>{TYPE_LABELS[type] || "Prodotto"}</span>
                    </div>
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr><td className="table-empty" colSpan={items.length + 1}>Non ci sono differenze nei dati disponibili.</td></tr>
          ) : rows.map((row) => (
            <tr key={row.key}>
              <th scope="row">{row.label}</th>
              {row.values.map((value, index) => <td key={`${row.key}-${items[index].id}`} className={value === "—" ? "is-empty" : ""}>{value}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
