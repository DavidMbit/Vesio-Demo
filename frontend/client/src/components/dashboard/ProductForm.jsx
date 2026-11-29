import React, { useEffect, useMemo, useState } from "react";
import { CONDITION_OPTIONS, TYPE_LABELS, getTypeFromCategoryId } from "../../constants/config.js";
import { FIELD_MAP } from "../../constants/fieldMap.js";
import { displayValueForItem, resolveMediaUrl } from "../../utils/productHelpers.js";
import { Icon } from "../common/Icon.jsx";
import { StatusMessage } from "../common/StatusMessage.jsx";

function fieldPlaceholder(field) {
  const examples = {
    brand: "Es. ASUS",
    model: "Es. ROG G16",
    cpu: "Es. Intel Core i7",
    gpu: "Es. NVIDIA GeForce RTX",
    ram: "Es. 16",
    storage: "Es. 1000",
    screenSize: "Es. 15.6",
    resolutionWidth: "Es. 1920",
    resolutionHeight: "Es. 1080",
    operatingSystem: "Es. Windows 11",
    psu: "Es. 650 W",
    year: "Es. 2024",
    km: "Es. 35000",
    fuelType: "Es. Benzina",
    engineDisplacement: "Es. 1499",
    horsepower: "Es. 150",
    transmission: "Seleziona cambio",
    bodyType: "Es. SUV",
    bikeType: "Es. Naked",
    consumption: "Es. 5.8",
    batteryCapacity: "Es. 5000",
    mainCamera: "Es. 50 MP",
    frontCamera: "Es. 12 MP",
    network: "Seleziona rete",
    storageType: "Seleziona formato"
  };
  return examples[field.key] || field.label;
}

function parseExtractedPrice(value) {
  if (typeof value === "number") {
    return Number.isFinite(value) && value >= 0 ? value : null;
  }

  if (typeof value !== "string") {
    return null;
  }

  let normalized = value
    .replace(/[€\s]/g, "")
    .trim();

  if (!normalized) return null;

  // Formato italiano: 1.299,99
  if (normalized.includes(",")) {
    normalized = normalized
      .replace(/\./g, "")
      .replace(",", ".");
  }

  const parsed = Number(normalized);

  return Number.isFinite(parsed) && parsed >= 0
    ? parsed
    : null;
}

export function ProductForm({
  editingItem = null,
  onSave,
  onCancelEdit,
  onExtractItem,
  statusMessage = "",
  statusType = "",
  isSaving = false
}) {
  const initialType = getTypeFromCategoryId(editingItem?.categoryId) || "cars";
  const [type, setType] = useState(initialType);
  const [name, setName] = useState(editingItem?.name || "");
  const [brand, setBrand] = useState(editingItem?.details?.brand || "");
  const [model, setModel] = useState(editingItem?.details?.model || "");
  const [price, setPrice] = useState(editingItem?.price != null ? String(editingItem.price) : "");
  const [condition, setCondition] = useState(editingItem?.condition || "USED");
  const [sourceUrl, setSourceUrl] = useState(editingItem?.sourceUrl || "");
  const [notes, setNotes] = useState(editingItem?.notes || "");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(resolveMediaUrl(editingItem?.imageUrl));
  const [extractedImageUrl, setExtractedImageUrl] = useState("");
  const [localError, setLocalError] = useState("");
  const [isExtracting, setIsExtracting] = useState(false);

  const [dynamicValues, setDynamicValues] = useState(() => {
    const dyn = {};
    (FIELD_MAP[initialType] || []).forEach((field) => {
      if (["brand", "model"].includes(field.key)) return;
      const value = editingItem?.details?.[field.key];
      if (value != null && value !== "") dyn[field.key] = String(value);
    });
    return dyn;
  });

useEffect(() => {
  if (imageFile) {
    const url = URL.createObjectURL(imageFile);
    setImagePreview(url);

    return () => URL.revokeObjectURL(url);
  }

  setImagePreview(
    extractedImageUrl || resolveMediaUrl(editingItem?.imageUrl)
  );

  return undefined;
}, [imageFile, extractedImageUrl, editingItem?.imageUrl]);

  const currentFields = FIELD_MAP[type] || [];
  const brandField = currentFields.find((field) => field.key === "brand");
  const modelField = currentFields.find((field) => field.key === "model");
  const brandOptions = brandField?.options || [];
  let modelOptions = modelField?.options || [];

  const optionsByParent = modelField?.optionsByParent;
  if (optionsByParent && brand) {
    const match = Object.entries(optionsByParent).find(
      ([key]) => key.toLowerCase() === brand.trim().toLowerCase()
    );
    if (match) modelOptions = match[1];
  }

  const dynamicFieldsList = useMemo(
    () => currentFields.filter((field) => !["brand", "model"].includes(field.key)),
    [currentFields]
  );

  const handleTypeChange = (newType) => {
    setType(newType);
    setDynamicValues({});
    setBrand("");
    setModel("");
    setLocalError("");
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    setLocalError("");
    setExtractedImageUrl("");

    if (!file) {
      setImageFile(null);
      return;
    }

    const accepted = ["image/jpeg", "image/png"];
    if (!accepted.includes(file.type)) {
      setLocalError("L'immagine deve essere in formato JPEG o PNG.");
      event.target.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setLocalError("L'immagine non può superare i 5 MB.");
      event.target.value = "";
      return;
    }

    setImageFile(file);
  };

  const getOptionsByParent = (optionsByParentMap, parentValue) => {
    if (!optionsByParentMap || !parentValue) return [];
    const normalized = String(parentValue).trim().toLowerCase();
    const match = Object.entries(optionsByParentMap).find(
      ([key]) => key.toLowerCase() === normalized
    );
    return match ? match[1] : [];
  };

const handleExtractItem = async () => {
  setLocalError("");

  if (!sourceUrl.trim()) {
    setLocalError("Inserisci prima l'URL del prodotto.");
    return;
  }

  if (!onExtractItem) {
    setLocalError("La funzione di estrazione non è configurata.");
    return;
  }

  try {
    setIsExtracting(true);

    const data = await onExtractItem(sourceUrl.trim());

    if (!data || typeof data !== "object") {
      throw new Error("Il backend non ha restituito dati validi.");
    }

    // Aggiorna i campi quando il backend restituisce un valore.
    if (data.name) {
      setName(String(data.name));
    }

    if (data.brand) {
      setBrand(String(data.brand));
    }

    if (data.model) {
      setModel(String(data.model));
    }

    if (data.price != null && data.price !== "") {
      const parsedPrice = parseExtractedPrice(data.price);

      if (parsedPrice !== null) {
        setPrice(String(parsedPrice));
      }
    }
    if (data.imageUrl) {
      setExtractedImageUrl(String(data.imageUrl));
      setImageFile(null);
    }
    setLocalError("");
  } catch (error) {
    setLocalError(
      error.message || "Non è stato possibile estrarre i dati."
    );
  } finally {
    setIsExtracting(false);
  }
};

  const handleSubmit = (event) => {
    event.preventDefault();
    setLocalError("");

    if (!name.trim()) {
      setLocalError("Inserisci il nome del prodotto.");
      return;
    }

    const numPrice = Number(price);
    if (!Number.isFinite(numPrice) || numPrice < 0) {
      setLocalError("Inserisci un prezzo valido maggiore o uguale a zero.");
      return;
    }

    if (!brand.trim() || !model.trim()) {
      setLocalError("Inserisci marca e modello del prodotto.");
      return;
    }

    const specializationData = {
      brand: brand.trim() || null,
      model: model.trim() || null
    };

    dynamicFieldsList.forEach((field) => {
      const rawValue = dynamicValues[field.key];
      if (rawValue == null || String(rawValue).trim() === "") {
        specializationData[field.key] = null;
      } else if (field.type === "number") {
        const numericValue = Number(rawValue);
        specializationData[field.key] = Number.isFinite(numericValue) ? numericValue : null;
      } else {
        specializationData[field.key] = String(rawValue).trim();
      }
    });

    onSave({
      type,
      name: name.trim(),
      price: numPrice,
      condition,
      sourceUrl: sourceUrl.trim() || null,
      notes: notes.trim() || null,
      specializationData,
      imageFile
    });
  };

  return (
    <section id="productFormPanel" className="form-panel" aria-labelledby="entryTitle">
      <div className="panel-header form-panel-header">
        <div>
          <span className="section-kicker">{editingItem ? "MODIFICA" : "NUOVO ELEMENTO"}</span>
          <h3 id="entryTitle">{editingItem ? "Modifica prodotto" : "Aggiungi un prodotto"}</h3>
          <p>Inserisci i dati che vuoi tenere nel tuo archivio. Le caratteristiche cambiano in base alla categoria.</p>
        </div>
        {editingItem && (
          <span className="editing-indicator">
            Stai modificando <strong>{editingItem.name}</strong>
          </span>
        )}
      </div>

      <form className="entry-form" onSubmit={handleSubmit} noValidate>
        <div className="form-layout">
          <div className="form-main">
            <div className="form-section">
              <div className="form-section-heading">
                <span>01</span>
                <div><strong>Informazioni generali</strong><small>Dati fondamentali del prodotto</small></div>
              </div>

              <div className="form-grid form-grid-2">
                <label className="field field-span-2">
                  <span>Nome prodotto <b>*</b></span>
                  <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Es. ASUS ROG G16" required disabled={isSaving} />
                </label>

                <label className="field">
                  <span>Categoria <b>*</b></span>
                  <select value={type} onChange={(event) => handleTypeChange(event.target.value)} disabled={Boolean(editingItem) || isSaving} required>
                    {Object.entries(TYPE_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
                  </select>
                </label>

                <label className="field">
                  <span>Condizione <b>*</b></span>
                  <select value={condition} onChange={(event) => setCondition(event.target.value)} disabled={isSaving} required>
                    {CONDITION_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                  </select>
                </label>

                <label className="field">
                  <span>Marca <b>*</b></span>
                  <input
                    value={brand}
                    onChange={(event) => setBrand(event.target.value)}
                    placeholder={fieldPlaceholder({ key: "brand" })}
                    list={brandOptions.length ? `${type}-brand-options` : undefined}
                    autoComplete="off"
                    disabled={isSaving}
                    required
                  />
                  {brandOptions.length > 0 && <datalist id={`${type}-brand-options`}>{brandOptions.map((option) => <option key={option} value={option} />)}</datalist>}
                </label>

                <label className="field">
                  <span>Modello <b>*</b></span>
                  <input
                    value={model}
                    onChange={(event) => setModel(event.target.value)}
                    placeholder="Es. ROG G16"
                    list={modelOptions.length ? `${type}-model-options` : undefined}
                    autoComplete="off"
                    disabled={isSaving}
                    required
                  />
                  {modelOptions.length > 0 && <datalist id={`${type}-model-options`}>{modelOptions.map((option) => <option key={option} value={option} />)}</datalist>}
                </label>

                <label className="field">
                  <span>Prezzo <b>*</b></span>
                  <div className="input-affix">
                    <span>€</span>
                    <input type="number" min="0" step="0.01" value={price} onChange={(event) => setPrice(event.target.value)} placeholder="0,00" required disabled={isSaving} />
                  </div>
                </label>

                <label className="field">
                  <span>URL prodotto</span>

                  <div className="input-with-icon">
                    <Icon name="link" size={16} />

                    <input
                      type="url"
                      inputMode="url"
                      value={sourceUrl}
                      onChange={(event) => setSourceUrl(event.target.value)}
                      placeholder="https://..."
                      disabled={isSaving || isExtracting}
                    />
                  </div>

                  <button
                    className="button secondary"
                    type="button"
                    onClick={handleExtractItem}
                    disabled={isSaving || isExtracting || !sourceUrl.trim()}
                  >
                    {isExtracting ? "Estrazione..." : "Estrai dati"}
                  </button>
                </label>
              </div>
            </div>

            <div className="form-section">
              <div className="form-section-heading">
                <span>02</span>
                <div><strong>Caratteristiche</strong><small>Solo i campi previsti dalla categoria scelta</small></div>
              </div>

              <div className="form-grid form-grid-2">
                {dynamicFieldsList.map((field) => {
                  let options = field.options || [];
                  if (field.optionsByParent && field.dependsOn) {
                    const parentValue = dynamicValues[field.dependsOn] || (field.dependsOn === "brand" ? brand : "");
                    options = getOptionsByParent(field.optionsByParent, parentValue);
                  }
                  const isSelect = options.length > 0 && !field.optionsByParent;
                  const step = ["screenSize", "consumption"].includes(field.key) ? "0.1" : "1";

                  return (
                    <label className="field" key={field.key}>
                      <span>{field.label}</span>
                      {isSelect ? (
                        <select
                          value={dynamicValues[field.key] || ""}
                          onChange={(event) => setDynamicValues((prev) => ({ ...prev, [field.key]: event.target.value }))}
                          disabled={isSaving}
                        >
                          <option value="">Non specificato</option>
                          {options.map((option) => <option key={option} value={option}>{option}</option>)}
                        </select>
                      ) : (
                        <input
                          type={field.type || "text"}
                          step={field.type === "number" ? step : undefined}
                          value={dynamicValues[field.key] || ""}
                          onChange={(event) => setDynamicValues((prev) => ({ ...prev, [field.key]: event.target.value }))}
                          placeholder={fieldPlaceholder(field)}
                          autoComplete="off"
                          disabled={isSaving}
                        />
                      )}
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="form-section">
              <div className="form-section-heading">
                <span>03</span>
                <div><strong>Note</strong><small>Un promemoria personale, facoltativo</small></div>
              </div>
              <label className="field">
                <span>Note personali</span>
                <textarea rows="4" value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Aggiungi una nota utile per ricordare perché stai valutando questo prodotto..." disabled={isSaving} />
              </label>
            </div>

            <div className="form-section form-section-last">
              <div className="form-section-heading">
                <span>04</span>
                <div><strong>Immagine</strong><small>Opzionale · JPEG o PNG fino a 5 MB</small></div>
              </div>
              <div className="image-upload-row">
                <div className="image-preview">
                  {imagePreview ? <img src={imagePreview} alt="Anteprima prodotto" /> : <Icon name="image" size={30} />}
                </div>
                <div className="image-upload-copy">
                  <label className="button secondary upload-button" htmlFor="itemImage">
                    <Icon name="image" size={16} /> Scegli immagine
                  </label>
                  <input id="itemImage" type="file" accept="image/jpeg,image/png" onChange={handleFileChange} disabled={isSaving} className="sr-only" />
                  <span>{imageFile ? imageFile.name : "L'immagine verrà collegata al prodotto salvato."}</span>
                </div>
              </div>
            </div>
          </div>

          <aside className="form-preview-card" aria-label="Anteprima del prodotto">
            <span className="section-kicker">ANTEPRIMA</span>
            <div className="preview-image">
              {imagePreview ? <img src={imagePreview} alt="" /> : <Icon name="image" size={38} />}
            </div>
            <span className="preview-category">{TYPE_LABELS[type]}</span>
            <h4>{name || "Nome prodotto"}</h4>
            <p>{[brand, model].filter(Boolean).join(" · ") || "Marca e modello"}</p>
            <strong>{price ? `€ ${Number(price).toLocaleString("it-IT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "Prezzo"}</strong>
            <div className="preview-divider" />
            <div className="preview-details">
              {dynamicFieldsList.slice(0, 4).map((field) => (
                <div key={field.key}><span>{field.label}</span><b>{dynamicValues[field.key] ? displayValueForItem({ details: dynamicValues }, field.key) : "—"}</b></div>
              ))}
            </div>
            <div className="preview-note">La preview non salva nulla da sola: usa il pulsante qui sotto per inviare i dati al backend.</div>
          </aside>
        </div>

        {(localError || statusMessage) && <StatusMessage message={localError || statusMessage} type={localError ? "error" : statusType} />}

        <div className="form-actions">
          <button className="button primary" type="submit" disabled={isSaving}>
            {isSaving ? "Salvataggio..." : editingItem ? "Aggiorna prodotto" : "Salva prodotto"}
            <Icon name="arrowRight" size={17} />
          </button>
          {editingItem && <button className="button secondary" type="button" onClick={onCancelEdit} disabled={isSaving}>Annulla</button>}
        </div>
      </form>
    </section>
  );
}
