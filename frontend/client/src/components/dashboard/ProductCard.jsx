import React from "react";
import { TYPE_ICONS, TYPE_LABELS, getTypeFromCategoryId } from "../../constants/config.js";
import { formatCurrency, safeUrl } from "../../utils/formatters.js";
import { displayValueForItem, resolveMediaUrl, valueForItem } from "../../utils/productHelpers.js";
import { Icon } from "../common/Icon.jsx";

export function ProductCard({ item, onEdit, onDelete }) {
  const type = getTypeFromCategoryId(item.categoryId);
  const brand = valueForItem(item, "brand");
  const model = valueForItem(item, "model");
  const sourceUrl = safeUrl(valueForItem(item, "sourceUrl"));
  const imageUrl = resolveMediaUrl(valueForItem(item, "imageUrl"));
  const featureKeys = ({
    pc: ["cpu", "gpu", "ram"],
    smartphone: ["ram", "storage", "screenSize"],
    cars: ["year", "km", "fuelType"],
    moto: ["year", "engineDisplacement", "horsepower"]
  })[type] || [];

  return (
    <article className="product-card-real">
      <div className="product-media">
        {imageUrl ? (
          <img src={imageUrl} alt="" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} />
        ) : (
          <div className="product-media-placeholder" aria-hidden="true">
            <Icon name={TYPE_ICONS[type] || "box"} size={36} />
          </div>
        )}
        <span className="category-tag">{TYPE_LABELS[type] || item.categoryName || "Prodotto"}</span>
      </div>

      <div className="product-card-body">
        <div className="product-card-title-row">
          <div>
            <h3>{item.name || "Prodotto senza nome"}</h3>
            {(brand || model) && <p>{[brand, model].filter(Boolean).join(" · ")}</p>}
          </div>
          <strong className="product-price">{formatCurrency(item.price)}</strong>
        </div>

        <div className="product-feature-list">
          {featureKeys.map((key) => (
            <div key={key}>
              <span>{({
                cpu: "CPU", gpu: "GPU", ram: "RAM", storage: "Storage", screenSize: "Schermo",
                year: "Anno", km: "Km", fuelType: "Carburante", engineDisplacement: "Cilindrata", horsepower: "Cavalli"
              })[key]}</span>
              <strong>{displayValueForItem(item, key)}</strong>
            </div>
          ))}
        </div>

        {valueForItem(item, "notes") && <p className="product-note">{valueForItem(item, "notes")}</p>}

        <div className="product-card-actions">
          <button className="button secondary" type="button" onClick={() => onEdit(item)}>
            <Icon name="edit" size={16} /> Modifica
          </button>
          {sourceUrl && (
            <a className="button secondary button-icon-text" href={sourceUrl} target="_blank" rel="noreferrer">
              <Icon name="external" size={16} /> Fonte
            </a>
          )}
          <button className="button danger" type="button" onClick={() => onDelete(item.id, item.name)}>
            <Icon name="trash" size={16} />
            <span className="sr-only">Elimina</span>
          </button>
        </div>
      </div>
    </article>
  );
}
