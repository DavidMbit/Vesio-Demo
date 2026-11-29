// Configurazione API e categorie supportate da Vesio.
export const API_ORIGIN = "https://vesio.onrender.com";
export const API_BASE_URL = `${API_ORIGIN}/api`;
export const USE_DEMO_MODE = false;

export const TYPE_LABELS = {
  cars: "Auto",
  moto: "Moto",
  pc: "PC",
  smartphone: "Smartphone"
};

export const TYPE_ICONS = {
  cars: "car",
  moto: "moto",
  pc: "monitor",
  smartphone: "phone"
};

export const CATEGORY_IDS = {
  cars: 3,
  moto: 4,
  pc: 5,
  smartphone: 6
};

export const CATEGORY_TYPES = {
  3: "cars",
  4: "moto",
  5: "pc",
  6: "smartphone"
};

export const CONDITION_OPTIONS = [
  { value: "NEW", label: "Nuovo" },
  { value: "USED", label: "Usato" },
  { value: "REFURBISHED", label: "Ricondizionato" },
  { value: "DAMAGED", label: "Danneggiato" }
];

export function getTypeFromCategoryId(categoryId) {
  return CATEGORY_TYPES[String(categoryId)] || null;
}

export function getCategoryIdFromType(type) {
  return CATEGORY_IDS[type] || null;
}
