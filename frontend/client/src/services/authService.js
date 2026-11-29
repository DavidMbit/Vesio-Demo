// ============================================================
//  authService.js — Autenticazione e gestione sessione
// ============================================================

import { apiRequest } from "./api.js";

const AUTH_STORAGE_KEY = "vesio.auth.session";

export function getAuthUser(response) {
  const user = response?.user || response?.data?.user || response?.data || response;
  return {
    id: user?.id ?? user?.userId ?? user?.user_id,
    username: user?.username ?? user?.user_name ?? user?.name
  };
}

export function saveSession(currentUser, token) {
  try {
    sessionStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({ currentUser, token })
    );
  } catch {
    // SessionStorage potrebbe non essere accessibile
  }
}

export function getPersistedSession() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(AUTH_STORAGE_KEY) || "null");
    if (!saved?.token || !saved?.currentUser) return null;
    return saved;
  } catch {
    return null;
  }
}

export function clearPersistedSession() {
  try {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // Ignores storage errors
  }
}

export async function backendLogin(username, password) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password })
  });
}

export async function backendRegisterUser(username, email, password) {
  return apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify({ username, email, password })
  });
}
