package org.example.diaport.service;

import org.example.diaport.dto.request.ChatAdviceRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class OllamaAdviceService {

    @Value("${ollama.base-url:http://localhost:11434}")
    private String baseUrl;

    @Value("${ollama.model:}")
    private String model;

    private final RestTemplate restTemplate = new RestTemplate();

    public String askAdvice(ChatAdviceRequest request) {
        try {
            requireValue(model, "ollama.model");

            String instructions = """
                Sei un assistente per DiaPort, un archivio personale di beni.
                Usa solo i dati forniti nel contesto.
                Dai consigli pratici, sintetici e motivati.
                Se i dati non bastano, dichiaralo chiaramente.
                Rispondi in italiano.
                """;

            String prompt = "Domanda utente: " + request.getQuestion() + "\n\nContesto archivio: " + request.getContext();

            Map<String, Object> payload = Map.of(
                    "model", model,
                    "system", instructions,
                    "prompt", prompt,
                    "stream", false
            );

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(payload, headers);

            Map<?, ?> response = restTemplate.postForObject(
                    trimTrailingSlash(baseUrl) + "/api/generate",
                    entity,
                    Map.class
            );

            if (response == null) {
                return "Nessuna risposta disponibile.";
            }

            Object outputText = response.get("response");
            if (outputText instanceof String text && !text.isBlank()) {
                return text;
            }

            return "Risposta AI non disponibile.";
        } catch (HttpStatusCodeException ex) {
            throw new RuntimeException("Errore Ollama: " + ex.getResponseBodyAsString(), ex);
        } catch (Exception ex) {
            throw new RuntimeException("Errore Ollama: " + ex.getMessage(), ex);
        }
    }

    private void requireValue(String value, String propertyName) {
        if (value == null || value.isBlank()) {
            throw new IllegalStateException("Configurazione mancante: " + propertyName);
        }
    }

    private String trimTrailingSlash(String value) {
        if (value == null || value.isBlank()) {
            throw new IllegalStateException("Configurazione mancante: ollama.base-url");
        }
        return value.endsWith("/") ? value.substring(0, value.length() - 1) : value;
    }
}
