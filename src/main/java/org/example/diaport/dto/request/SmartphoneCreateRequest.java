package org.example.diaport.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public class SmartphoneCreateRequest {

    @Size(max = 100, message = "Marca troppo lunga")
    private String brand;

    @Size(max = 100, message = "Modello troppo lungo")
    private String model;

    @Positive(message = "La RAM deve essere positiva")
    private Integer ram;

    @Positive(message = "Lo storage deve essere positivo")
    private Integer storage;

    @DecimalMin(value = "0.1", message = "La dimensione dello schermo deve essere positiva")
    private BigDecimal screenSize;

    @Size(max = 20, message = "Risoluzione troppo lunga")
    private String resolution;

    @Size(max = 100, message = "Sistema operativo troppo lungo")
    private String operatingSystem;

    @Positive(message = "La batteria deve essere positiva")
    private Integer batteryCapacity;

    @Size(max = 100, message = "Fotocamera principale troppo lunga")
    private String mainCamera;

    @Size(max = 100, message = "Fotocamera frontale troppo lunga")
    private String frontCamera;

    @Size(max = 20, message = "Rete troppo lunga")
    private String network;

    public SmartphoneCreateRequest() {}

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

    public Integer getRam() {
        return ram;
    }

    public void setRam(Integer ram) {
        this.ram = ram;
    }

    public Integer getStorage() {
        return storage;
    }

    public void setStorage(Integer storage) {
        this.storage = storage;
    }

    public BigDecimal getScreenSize() {
        return screenSize;
    }

    public void setScreenSize(BigDecimal screenSize) {
        this.screenSize = screenSize;
    }

    public String getResolution() {
        return resolution;
    }

    public void setResolution(String resolution) {
        this.resolution = resolution;
    }

    public String getOperatingSystem() {
        return operatingSystem;
    }

    public void setOperatingSystem(String operatingSystem) {
        this.operatingSystem = operatingSystem;
    }

    public Integer getBatteryCapacity() {
        return batteryCapacity;
    }

    public void setBatteryCapacity(Integer batteryCapacity) {
        this.batteryCapacity = batteryCapacity;
    }

    public String getMainCamera() {
        return mainCamera;
    }

    public void setMainCamera(String mainCamera) {
        this.mainCamera = mainCamera;
    }

    public String getFrontCamera() {
        return frontCamera;
    }

    public void setFrontCamera(String frontCamera) {
        this.frontCamera = frontCamera;
    }

    public String getNetwork() {
        return network;
    }

    public void setNetwork(String network) {
        this.network = network;
    }
}
