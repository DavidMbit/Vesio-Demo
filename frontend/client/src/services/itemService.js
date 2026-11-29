// ============================================================
//  itemService.js — Chiamate CRUD per items e specializzazioni
// ============================================================

import { apiRequest, normalizeItemsResponse, unwrapResourcePayload } from "./api.js";
import { getTypeFromCategoryId } from "../constants/config.js";

// --- Base Items ---

export async function backendGetItems(token) {
  const payload = await apiRequest("/items", { method: "GET" }, token);
  return normalizeItemsResponse(payload);
}

export async function backendCreateItem(payload, token) {
  return apiRequest("/items", {
    method: "POST",
    body: JSON.stringify(payload)
  }, token);
}

export async function backendUpdateItem(itemId, payload, token) {
  return apiRequest(`/items/${itemId}`, {
    method: "PUT",
    body: JSON.stringify(payload)
  }, token);
}

export async function backendUploadItemImage(itemId, file, token) {
  const formData = new FormData();
  formData.append("image", file);

  return apiRequest(
    `/items/${itemId}/image`,
    {
      method: "POST",
      body: formData
    },
    token
  );
}

export async function backendDeleteItem(itemId, token) {
  return apiRequest(`/items/${itemId}`, {
    method: "DELETE"
  }, token);
}

export async function backendExtractItemFromUrl(url, token) {
  return apiRequest(
    "/items/extract",
    {
      method: "POST",
      body: JSON.stringify({ url })
    },
    token
  );
}

// --- Specializzazioni: Cars ---

export async function backendGetCar(itemId, token) {
  const payload = await apiRequest(`/items/${itemId}/cars`, { method: "GET" }, token);
  return unwrapResourcePayload(payload);
}

export async function backendCreateCar(itemId, payload, token) {
  return apiRequest(`/items/${itemId}/cars`, {
    method: "POST",
    body: JSON.stringify(payload)
  }, token);
}

export async function backendUpdateCar(itemId, payload, token) {
  return apiRequest(`/items/${itemId}/cars`, {
    method: "PUT",
    body: JSON.stringify(payload)
  }, token);
}

// --- Specializzazioni: Moto ---

export async function backendGetMoto(itemId, token) {
  const payload = await apiRequest(`/items/${itemId}/moto`, { method: "GET" }, token);
  return unwrapResourcePayload(payload);
}

export async function backendCreateMoto(itemId, payload, token) {
  return apiRequest(`/items/${itemId}/moto`, {
    method: "POST",
    body: JSON.stringify(payload)
  }, token);
}

export async function backendUpdateMoto(itemId, payload, token) {
  return apiRequest(`/items/${itemId}/moto`, {
    method: "PUT",
    body: JSON.stringify(payload)
  }, token);
}

// --- Specializzazioni: PC ---

export async function backendGetPc(itemId, token) {
  const payload = await apiRequest(`/items/${itemId}/pc`, { method: "GET" }, token);
  return unwrapResourcePayload(payload);
}

export async function backendCreatePc(itemId, payload, token) {
  return apiRequest(`/items/${itemId}/pc`, {
    method: "POST",
    body: JSON.stringify(payload)
  }, token);
}

export async function backendUpdatePc(itemId, payload, token) {
  return apiRequest(`/items/${itemId}/pc`, {
    method: "PUT",
    body: JSON.stringify(payload)
  }, token);
}

// --- Specializzazioni: Smartphone ---

export async function backendGetSmartphone(itemId, token) {
  const payload = await apiRequest(`/items/${itemId}/smartphone`, { method: "GET" }, token);
  return unwrapResourcePayload(payload);
}

export async function backendCreateSmartphone(itemId, payload, token) {
  return apiRequest(`/items/${itemId}/smartphone`, {
    method: "POST",
    body: JSON.stringify(payload)
  }, token);
}

export async function backendUpdateSmartphone(itemId, payload, token) {
  return apiRequest(`/items/${itemId}/smartphone`, {
    method: "PUT",
    body: JSON.stringify(payload)
  }, token);
}

// --- Dispatcher per tipo ---

export async function getSpecialization(type, itemId, token) {
  switch (type) {
    case "cars":
      return backendGetCar(itemId, token);
    case "moto":
      return backendGetMoto(itemId, token);
    case "pc":
      return backendGetPc(itemId, token);
    case "smartphone":
      return backendGetSmartphone(itemId, token);
    default:
      return null;
  }
}

export async function createSpecialization(type, itemId, data, token) {
  switch (type) {
    case "cars":
      return backendCreateCar(itemId, data, token);
    case "moto":
      return backendCreateMoto(itemId, data, token);
    case "pc":
      return backendCreatePc(itemId, data, token);
    case "smartphone":
      return backendCreateSmartphone(itemId, data, token);
    default:
      return null;
  }
}

export async function updateSpecialization(type, itemId, data, token) {
  switch (type) {
    case "cars":
      return backendUpdateCar(itemId, data, token);
    case "moto":
      return backendUpdateMoto(itemId, data, token);
    case "pc":
      return backendUpdatePc(itemId, data, token);
    case "smartphone":
      return backendUpdateSmartphone(itemId, data, token);
    default:
      return null;
  }
}

export async function backendGetItemsWithDetails(token) {
  const items = await backendGetItems(token);

  const hydrated = await Promise.all(
    items.map(async (item) => {
      const type = getTypeFromCategoryId(item.categoryId);
      if (!type || !item.id) return { ...item, details: {} };

      try {
        const details = await getSpecialization(type, item.id, token);
        return { ...item, details: unwrapResourcePayload(details) || {} };
      } catch (error) {
        console.warn(`Dettagli non disponibili per item ${item.id}`, error);
        return { ...item, details: {} };
      }
    })
  );

  return hydrated;
}

export function getCreatedItemId(response) {
  const item = response?.item ?? response?.data?.item ?? response?.data ?? response;
  return item?.id ?? item?.itemId ?? item?.item_id;
}
