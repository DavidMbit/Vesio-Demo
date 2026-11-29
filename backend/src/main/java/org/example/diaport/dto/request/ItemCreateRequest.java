package org.example.diaport.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public class ItemCreateRequest {

    @NotNull(message = "Categoria obbligatoria")
    private Integer categoryId;

    @NotBlank(message = "Nome obbligatorio")
    @Size(max = 255, message = "Nome troppo lungo")
    private String name;

    @PositiveOrZero(message = "Il prezzo non può essere negativo")
    private BigDecimal price;

    @NotBlank(message = "Condizione obbligatoria")
    @Pattern(
            regexp = "NEW|USED|REFURBISHED|DAMAGED",
            message = "Condizione non valida"
    )
    private String condition;

    @Size(max = 2048, message = "URL troppo lungo")
    private String sourceUrl;

    private String notes;

    public Integer getCategoryId() {
        return categoryId;
    }

    public String getName() {
        return name;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public String getCondition() {
        return condition;
    }

    public String getSourceUrl() {
        return sourceUrl;
    }

    public String getNotes() {
        return notes;
    }
}