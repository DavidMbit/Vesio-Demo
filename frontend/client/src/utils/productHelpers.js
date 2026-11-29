import { API_ORIGIN } from "../constants/config.js";

export function resolveMediaUrl(url) {
  if (!url || typeof url !== "string") {
    return null;
  }

  const value = url.trim();

  if (!value) {
    return null;
  }

  // URL assoluti o risorse già gestite dal browser
  if (/^(https?:|data:|blob:)/i.test(value)) {
    return value;
  }

  // URL relativi al server backend
  if (value.startsWith("//")) {
    return `${window.location.protocol}${value}`;
  }

  return `${API_ORIGIN}/${value.replace(/^\/+/, "")}`;
}
export function valueForItem(item, key) {
  const data = { ...item, ...(item.details || {}) };
  const aliases = {
    sourceUrl: ["sourceUrl", "source_url", "url"],
    notes: ["notes", "note"],
    fuelType: ["fuelType", "fuel_type"],
    engineDisplacement: ["engineDisplacement", "engine_displacement"],
    horsepower: ["horsepower", "horse_power"],
    storageType: ["storageType", "storage_type"],
    screenSize: ["screenSize", "screen_size"],
    resolution: ["resolution", "resolution"],
    operatingSystem: ["operatingSystem", "operating_system"],
    batteryCapacity: ["batteryCapacity", "battery_capacity"],
    mainCamera: ["mainCamera", "main_camera"],
    frontCamera: ["frontCamera", "front_camera"],
    bikeType: ["bikeType", "bike_type"],
    bodyType: ["bodyType", "body_type"]
  };

  const keys = aliases[key] || [key];
  return keys
    .map((candidate) => data[candidate])
    .find((val) => val !== undefined && val !== null && val !== "");
}

export function displayValueForItem(item, key) {
  if (key === "price") return formatCurrency(valueForItem(item, key));
  const val = valueForItem(item, key);
  return val === undefined ? "—" : formatDisplayValue(val);
}
