// Funzioni di formattazione numeri, valuta e valori per Vesio

export function formatNumber(value, options = {}) {
  const number = Number(value || 0);
  return new Intl.NumberFormat("it-IT", options).format(number);
}

export function formatCurrency(value) {
  return `€ ${formatNumber(value, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatDisplayValue(value) {
  if (value === undefined || value === null || value === "") return "—";
  if (typeof value === "number") return formatNumber(value);
  if (typeof value === "string" && /^-?\d+(\.\d+)?$/.test(value.trim())) {
    return formatNumber(Number(value));
  }
  return value;
}

export function formatKey(key) {
  if (!key) return "";
  return key.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());
}

export function safeUrl(value) {
  try {
    const url = new URL(String(value));
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}
