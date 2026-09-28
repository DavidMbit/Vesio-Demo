package org.example.diaport.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "moto")
public class Moto {

    @Id
    @Column(name = "item_id")
    private Integer itemId;

    @OneToOne
    @MapsId
    @JoinColumn(name = "item_id")
    private Item item;

    @Column(name = "brand", length = 100)
    private String brand;

    @Column(name = "model", length = 100)
    private String model;

    @Column(name = "year")
    private Short year;

    @Column(name = "km")
    private Integer km;

    @Column(name = "fuel_type", length = 30)
    private String fuelType;

    @Column(name = "engine_displacement")
    private Integer engineDisplacement;

    @Column(name = "horsepower")
    private Short horsepower;

    @Column(name = "transmission", length = 30)
    private String transmission;

    @Column(name = "bike_type", length = 30)
    private String bikeType;

    @Column(name = "consumption", precision = 5, scale = 2)
    private BigDecimal consumption;

    public Moto() {
    }

    public Integer getItemId() {
        return itemId;
    }

    public void setItemId(Integer itemId) {
        this.itemId = itemId;
    }

    public Item getItem() {
        return item;
    }

    public void setItem(Item item) {
        this.item = item;
    }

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

    public String getBikeType() {
        return bikeType;
    }

    public void setBikeType(String bikeType) {
        this.bikeType = bikeType;
    }

    public BigDecimal getConsumption() {
        return consumption;
    }

    public void setConsumption(BigDecimal consumption) {
        this.consumption = consumption;
    }
}












