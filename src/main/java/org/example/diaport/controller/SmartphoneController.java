package org.example.diaport.controller;

import jakarta.validation.Valid;
import org.example.diaport.dto.request.SmartphoneCreateRequest;
import org.example.diaport.dto.response.SmartphoneResponse;
import org.example.diaport.service.SmartphoneService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/items/{itemId}/smartphone")
public class SmartphoneController {

    private final SmartphoneService smartphoneService;

    public SmartphoneController(SmartphoneService smartphoneService) {
        this.smartphoneService = smartphoneService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public SmartphoneResponse create(
            @PathVariable Integer itemId,
            @Valid @RequestBody SmartphoneCreateRequest request,
            Authentication authentication) {

        return smartphoneService.create(
                itemId,
                request,
                authentication
        );
    }

    @GetMapping
    public SmartphoneResponse findByItemId(
            @PathVariable Integer itemId,
            Authentication authentication) {

        return smartphoneService.findByItemId(
                itemId,
                authentication
        );
    }

    @PutMapping
    public SmartphoneResponse update(
            @PathVariable Integer itemId,
            @Valid @RequestBody SmartphoneCreateRequest request,
            Authentication authentication) {

        return smartphoneService.update(
                itemId,
                request,
                authentication
        );
    }

}
