// ============================================================
//  aiService.js — Servizio assistente AI (se supportato dal backend)
// ============================================================

import { apiRequest } from "./api.js";

export async function backendAskAssistant(payload, token) {
  return apiRequest("/chat/advice", {
    method: "POST",
    body: JSON.stringify(payload)
  }, token);
}
