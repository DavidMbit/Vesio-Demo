package org.example.diaport.dto.response;

import java.math.BigDecimal;

public class SmartphoneResponse {

    private Integer itemId;
    private String brand;
    private String model;
    private Integer ram;
    private Integer storage;
    private BigDecimal screenSize;
    private String resolution;
    private String operatingSystem;
    private Integer batteryCapacity;
    private String mainCamera;
    private String frontCamera;
    private String network;

    public SmartphoneResponse(
            Integer itemId,
            String brand,
            String model,
            Integer ram,
            Integer storage,
            BigDecimal screenSize,
            String resolution,
            String operatingSystem,
            Integer batteryCapacity,
            String mainCamera,
            String frontCamera,
            String network) {

        this.itemId = itemId;
        this.brand = brand;
        this.model = model;
        this.ram = ram;
        this.storage = storage;
        this.screenSize = screenSize;
        this.resolution = resolution;
        this.operatingSystem = operatingSystem;
        this.batteryCapacity = batteryCapacity;
        this.mainCamera = mainCamera;
        this.frontCamera = frontCamera;
        this.network = network;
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

    public Integer getRam() {
        return ram;
    }

    public Integer getStorage() {
        return storage;
    }

    public BigDecimal getScreenSize() {
        return screenSize;
    }

    public String getResolution() {
        return resolution;
    }

    public String getOperatingSystem() {
        return operatingSystem;
    }

    public Integer getBatteryCapacity() {
        return batteryCapacity;
    }

    public String getMainCamera() {
        return mainCamera;
    }

    public String getFrontCamera() {
        return frontCamera;
    }

    public String getNetwork() {
        return network;
    }
}
