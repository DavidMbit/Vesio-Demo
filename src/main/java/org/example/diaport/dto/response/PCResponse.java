package org.example.diaport.dto.response;

import java.math.BigDecimal;

public class PCResponse {

    private Integer itemId;
    private String brand;
    private String model;
    private String pcType;
    private String cpu;
    private String gpu;
    private Integer ram;
    private Integer storage;
    private String storageType;
    private BigDecimal screenSize;
    private String resolution;
    private String operatingSystem;
    private String psu;

    public PCResponse(
            Integer itemId,
            String brand,
            String model,
            String pcType,
            String cpu,
            String gpu,
            Integer ram,
            Integer storage,
            String storageType,
            BigDecimal screenSize,
            String resolution,
            String operatingSystem,
            String psu) {

        this.itemId = itemId;
        this.brand = brand;
        this.model = model;
        this.pcType = pcType;
        this.cpu = cpu;
        this.gpu = gpu;
        this.ram = ram;
        this.storage = storage;
        this.storageType = storageType;
        this.screenSize = screenSize;
        this.resolution = resolution;
        this.operatingSystem = operatingSystem;
        this.psu = psu;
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

    public String getPcType() {
        return pcType;
    }

    public String getCpu() {
        return cpu;
    }

    public String getGpu() {
        return gpu;
    }

    public Integer getRam() {
        return ram;
    }

    public Integer getStorage() {
        return storage;
    }

    public String getStorageType() {
        return storageType;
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

    public String getPsu() {
        return psu;
    }
}
