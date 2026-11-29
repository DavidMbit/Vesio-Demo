package org.example.diaport.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public class PCCreateRequest {

    @Size(max = 100, message = "Marca troppo lunga")
    private String brand;

    @Size(max = 100, message = "Modello troppo lungo")
    private String model;

    @Size(max = 20, message = "Tipo di PC troppo lungo")
    private String pcType;

    @Size(max = 150, message = "CPU troppo lunga")
    private String cpu;

    @Size(max = 150, message = "GPU troppo lunga")
    private String gpu;

    @Positive(message = "La RAM deve essere positiva")
    private Integer ram;

    @Positive(message = "Lo storage deve essere positivo")
    private Integer storage;

    @Size(max = 20, message = "Tipo di storage troppo lungo")
    private String storageType;

    @DecimalMin(value = "0.1", message = "La dimensione dello schermo deve essere positiva")
    private BigDecimal screenSize;

    @Size(max = 20, message = "Risoluzione troppo lunga")
    private String resolution;

    @Size(max = 100, message = "Sistema operativo troppo lungo")
    private String operatingSystem;

    @Size(max = 100, message = "PSU troppo lungo")
    private String psu;

    public PCCreateRequest() {}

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

    public String getPcType() {
        return pcType;
    }

    public void setPcType(String pcType) {
        this.pcType = pcType;
    }

    public String getCpu() {
        return cpu;
    }

    public void setCpu(String cpu) {
        this.cpu = cpu;
    }

    public String getGpu() {
        return gpu;
    }

    public void setGpu(String gpu) {
        this.gpu = gpu;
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

    public String getStorageType() {
        return storageType;
    }

    public void setStorageType(String storageType) {
        this.storageType = storageType;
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

    public String getPsu() {
        return psu;
    }

    public void setPsu(String psu) {
        this.psu = psu;
    }
}
