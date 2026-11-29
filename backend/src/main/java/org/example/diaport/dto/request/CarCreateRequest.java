package org.example.diaport.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public class CarCreateRequest {

    @NotBlank(message = "Marca obbligatoria")
    @Size(max = 100, message = "Marca troppo lunga")
    private String brand;

    @NotBlank(message = "Modello obbligatorio")
    @Size(max = 100, message = "Modello troppo lungo")
    private String model;

    private Short year;

    @PositiveOrZero(message = "I chilometri non possono essere negativi")
    private Integer km;

    @Size(max = 30, message = "Tipo di carburante troppo lungo")
    private String fuelType;

    @Positive(message = "La cilindrata deve essere positiva")
    private Integer engineDisplacement;

    private Short horsepower;

    @Size(max = 30, message = "Trasmissione troppo lunga")
    private String transmission;

    @Size(max = 30, message = "Tipo di carrozzeria troppo lungo")
    private String bodyType;

    @DecimalMin(value = "0.01", message = "Il consumo deve essere positivo")
    private BigDecimal consumption;

    public CarCreateRequest() {}

    public String getBrand() {
        return brand;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public Short getYear() {
        return year;
    }

    public void setYear(Short year) {
        this.year = year;
    }

    public Integer getKm() {
        return km;
    }

    public void setKm(Integer km) {
        this.km = km;
    }

    public String getFuelType() {
        return fuelType;
    }

    public void setFuelType(String fuelType) {
        this.fuelType = fuelType;
    }

    public Integer getEngineDisplacement() {
        return engineDisplacement;
    }

    public void setEngineDisplacement(Integer engineDisplacement) {
        this.engineDisplacement = engineDisplacement;
    }

    public Short getHorsepower() {
        return horsepower;
    }

    public void setHorsepower(Short horsepower) {
        this.horsepower = horsepower;
    }

    public String getTransmission() {
        return transmission;
    }

    public void setTransmission(String transmission) {
        this.transmission = transmission;
    }

    public String getBodyType() {
        return bodyType;
    }

    public void setBodyType(String bodyType) {
        this.bodyType = bodyType;
    }

    public BigDecimal getConsumption() {
        return consumption;
    }

    public void setConsumption(BigDecimal consumption) {
        this.consumption = consumption;
    }
}