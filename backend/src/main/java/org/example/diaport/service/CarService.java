package org.example.diaport.service;

import org.example.diaport.dto.response.CarResponse;
import org.example.diaport.dto.request.CarCreateRequest;
import org.example.diaport.entity.Car;
import org.example.diaport.entity.Item;
import org.example.diaport.entity.User;
import org.example.diaport.exception.ForbiddenException;
import org.example.diaport.repository.CarRepository;
import org.example.diaport.repository.ItemRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class CarService {

    private final CarRepository carRepository;
    private final ItemRepository itemRepository;

    public CarService(CarRepository carRepository,
                      ItemRepository itemRepository) {
        this.carRepository = carRepository;
        this.itemRepository = itemRepository;
    }
    @Transactional
    public CarResponse create(
            Integer itemId,
            CarCreateRequest request,
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        Item item = itemRepository.findById(itemId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Item non trovato"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new IllegalArgumentException(
                    "Non puoi modificare questo item");
        }

        if (carRepository.existsById(itemId)) {
            throw new IllegalArgumentException(
                    "Questo item ha già una configurazione auto");
        }

        Car car = new Car();

        car.setItem(item);
        car.setBrand(request.getBrand());
        car.setModel(request.getModel());
        car.setYear(request.getYear());
        car.setKm(request.getKm());
        car.setFuelType(request.getFuelType());
        car.setEngineDisplacement(request.getEngineDisplacement());
        car.setHorsepower(request.getHorsepower());
        car.setTransmission(request.getTransmission());
        car.setBodyType(request.getBodyType());
        car.setConsumption(request.getConsumption());


        Car savedCar = carRepository.save(car);

        return new CarResponse(
                savedCar.getItemId(),
                savedCar.getBrand(),
                savedCar.getModel(),
                savedCar.getYear(),
                savedCar.getKm(),
                savedCar.getFuelType(),
                savedCar.getEngineDisplacement(),
                savedCar.getHorsepower(),
                savedCar.getTransmission(),
                savedCar.getBodyType(),
                savedCar.getConsumption()
        );
    }

    public CarResponse findByItemId(
            Integer itemId,
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        Item item = itemRepository.findById(itemId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Item non trovato"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new ForbiddenException(
                    "Non puoi accedere a questo item");
        }

        Car car = carRepository.findById(itemId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Configurazione auto non trovata"));

        return new CarResponse(
                car.getItemId(),
                car.getBrand(),
                car.getModel(),
                car.getYear(),
                car.getKm(),
                car.getFuelType(),
                car.getEngineDisplacement(),
                car.getHorsepower(),
                car.getTransmission(),
                car.getBodyType(),
                car.getConsumption()
        );
    }

    @Transactional
    public CarResponse update(
            Integer itemId,
            CarCreateRequest request,
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        Item item = itemRepository.findById(itemId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Item non trovato"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new ForbiddenException(
                    "Non puoi modificare questo item");
        }

        Car car = carRepository.findById(itemId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Configurazione auto non trovata"));

        car.setBrand(request.getBrand());
        car.setModel(request.getModel());
        car.setYear(request.getYear());
        car.setKm(request.getKm());
        car.setFuelType(request.getFuelType());
        car.setEngineDisplacement(request.getEngineDisplacement());
        car.setHorsepower(request.getHorsepower());
        car.setTransmission(request.getTransmission());
        car.setBodyType(request.getBodyType());
        car.setConsumption(request.getConsumption());

        Car updatedCar = carRepository.save(car);

        return new CarResponse(
                updatedCar.getItemId(),
                updatedCar.getBrand(),
                updatedCar.getModel(),
                updatedCar.getYear(),
                updatedCar.getKm(),
                updatedCar.getFuelType(),
                updatedCar.getEngineDisplacement(),
                updatedCar.getHorsepower(),
                updatedCar.getTransmission(),
                updatedCar.getBodyType(),
                updatedCar.getConsumption()
        );
    }

}
