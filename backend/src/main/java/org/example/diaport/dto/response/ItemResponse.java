package org.example.diaport.dto.response;

import java.math.BigDecimal;

public class ItemResponse {

    private Integer id;
    private Integer categoryId;
    private String name;
    private BigDecimal price;
    private String condition;
    private String sourceUrl;
    private String notes;
    private String imageUrl;

    public ItemResponse(
            Integer id,
            Integer categoryId,
            String name,
            BigDecimal price,
            String condition,
            String sourceUrl,
            String notes,
            String imageUrl) {

        this.id = id;
        this.categoryId = categoryId;
        this.name = name;
        this.price = price;
        this.condition = condition;
        this.sourceUrl = sourceUrl;
        this.notes = notes;
        this.imageUrl = imageUrl;
    }

    public Integer getId() {
        return id;
    }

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

    public String getImageUrl() {return imageUrl;}
}