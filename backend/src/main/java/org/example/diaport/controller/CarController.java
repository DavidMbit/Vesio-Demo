package org.example.diaport.controller;

import jakarta.validation.Valid;
import org.example.diaport.dto.request.CarCreateRequest;
import org.example.diaport.dto.response.CarResponse;
import org.example.diaport.service.CarService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/items/{itemId}/cars")
public class CarController {

    private final CarService carService;

    public CarController(CarService carService) {
        this.carService = carService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CarResponse create(
            @PathVariable Integer itemId,
            @Valid @RequestBody CarCreateRequest request,
            Authentication authentication) {

        return carService.create(
                itemId,
                request,
                authentication
        );
    }

    @GetMapping
    public CarResponse findByItemId(
            @PathVariable Integer itemId,
            Authentication authentication) {

        return carService.findByItemId(
                itemId,
                authentication
        );
    }

    @PutMapping
    public CarResponse update(
            @PathVariable Integer itemId,
            @Valid @RequestBody CarCreateRequest request,
            Authentication authentication) {

        return carService.update(
                itemId,
                request,
                authentication
        );
    }

}
