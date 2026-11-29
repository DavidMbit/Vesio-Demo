// ============================================================
//  api.js — Chiamate HTTP verso il backend Spring Boot
// ============================================================

import { API_BASE_URL } from "../constants/config.js";

export function firstDefined(...values) {
  return values.find((value) => value !== undefined && value !== null);
}

export function extractItemsPayload(payload) {
  if (Array.isArray(payload)) return payload;

  const containers = [
    payload?.items,
    payload?.data,
    payload?.results,
    payload?.content,
    payload?.data?.items,
    payload?.data?.results,
    payload?.data?.content
  ];

  return containers.find((value) => Array.isArray(value)) || null;
}

export function unwrapResourcePayload(payload) {
  return payload?.car
    ?? payload?.moto
    ?? payload?.pc
    ?? payload?.smartphone
    ?? payload?.data?.car
    ?? payload?.data?.moto
    ?? payload?.data?.pc
    ?? payload?.data?.smartphone
    ?? payload?.data
    ?? payload?.item
    ?? payload;
}

export function normalizeItemsResponse(payload) {
  const items = extractItemsPayload(payload);

  if (!items) {
    throw new Error("La risposta GET /items non contiene una lista di oggetti valida.");
  }

  return items
    .filter((item) => item && typeof item === "object")
    .map((item) => {
      const category = item.category && typeof item.category === "object"
        ? item.category
        : null;

      return {
        ...item,
        id: firstDefined(item.id, item.itemId, item.item_id),
        name: firstDefined(item.name, item.nome, item.title),
        price: firstDefined(item.price, item.prezzo, item.amount, 0),
        categoryId: firstDefined(
          item.categoryId,
          item.category_id,
          item.categoryID,
          category?.id
        ),
        categoryName: firstDefined(
          item.categoryName,
          item.category_name,
          typeof item.category === "string" ? item.category : null,
          category?.name,
          category?.label
        ),
        condition: firstDefined(item.condition, item.condizione),
        sourceUrl: firstDefined(item.sourceUrl, item.source_url),
        notes: firstDefined(item.notes, item.note),
        imageUrl: firstDefined(item.imageUrl, item.image_url)
      };
    });
}

export function parseApiError(text, status) {
  if (!text) return `Errore API ${status}`;
  try {
    const payload = JSON.parse(text);
    if (typeof payload?.reason === "string" && payload.reason.trim()) return payload.reason.trim();
    if (typeof payload?.message === "string" && payload.message.trim()) return payload.message.trim();
    if (typeof payload?.error === "string" && payload.error.trim()) return payload.error.trim();
  } catch {
    /* usa il testo grezzo */
  }
  return text;
}

export async function apiRequest(path, options = {}, token = null) {
  const isFormData = options.body instanceof FormData;

  const headers = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...(options.headers || {})
  };

  // Per FormData, rimuove l'eventuale Content-Type predefinito.
  if (isFormData) {
    delete headers["Content-Type"];
    delete headers["content-type"];
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const endpoint = `${API_BASE_URL}${path}`;
  const response = await fetch(endpoint, {
    ...options,
    headers
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(parseApiError(text, response.status));
  }

  if (response.status === 204) return null;

  return response.json();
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