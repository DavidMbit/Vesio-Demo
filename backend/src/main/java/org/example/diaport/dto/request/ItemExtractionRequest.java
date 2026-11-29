package org.example.diaport.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ItemExtractionRequest(
        @NotBlank(message = "L'URL è obbligatorio")
        @Size(max = 2048, message = "L'URL è troppo lungo")
        String url
) {
}