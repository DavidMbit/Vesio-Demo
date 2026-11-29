package org.example.diaport.dto.response;

public record ItemExtractionResponse(
        String name,
        String price,
        String sourceUrl,
        String imageUrl,
        String brand,
        String model
) {
}
