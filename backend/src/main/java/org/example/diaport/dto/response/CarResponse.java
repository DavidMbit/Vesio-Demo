package org.example.diaport.dto.response;

import java.math.BigDecimal;

public class CarResponse {

    private Integer itemId;
    private String brand;
    private String model;
    private Short year;
    private Integer km;
    private String fuelType;
    private Integer engineDisplacement;
    private Short horsepower;
    private String transmission;
    private String bodyType;
    private BigDecimal consumption;

    public CarResponse(
            Integer itemId,
            String brand,
            String model,
            Short year,
            Integer km,
            String fuelType,
            Integer engineDisplacement,
            Short horsepower,
            String transmission,
            String bodyType,
            BigDecimal consumption) {

        this.itemId = itemId;
        this.brand = brand;
        this.model = model;
        this.year = year;
        this.km = km;
        this.fuelType = fuelType;
        this.engineDisplacement = engineDisplacement;
        this.horsepower = horsepower;
        this.transmission = transmission;
        this.bodyType = bodyType;
        this.consumption = consumption;
    }

    public Integer getItemId() {
        return itemId;
    }

    public String getBrand() {
        return brand;
    }

    public String getModel() {
        return model;
    }

    public Short getYear() {
        return year;
    }

    public Integer getKm() {
        return km;
    }

    public String getFuelType() {
        return fuelType;
    }

    public Integer getEngineDisplacement() {
        return engineDisplacement;
    }

    public Short getHorsepower() {
        return horsepower;
    }

    public String getTransmission() {
        return transmission;
    }

    public String getBodyType() {
        return bodyType;
    }

    public BigDecimal getConsumption() {
        return consumption;
    }
}