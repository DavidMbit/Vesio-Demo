package org.example.diaport.controller;

import jakarta.validation.Valid;
import org.example.diaport.dto.request.MotoCreateRequest;
import org.example.diaport.dto.response.MotoResponse;
import org.example.diaport.service.MotoService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/items/{itemId}/moto")
public class MotoController {

    private final MotoService motoService;

    public MotoController(MotoService motoService) {
        this.motoService = motoService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MotoResponse create(
            @PathVariable Integer itemId,
            @Valid @RequestBody MotoCreateRequest request,
            Authentication authentication) {

        return motoService.create(
                itemId,
                request,
                authentication
        );
    }

    @GetMapping
    public MotoResponse findByItemId(
            @PathVariable Integer itemId,
            Authentication authentication) {

        return motoService.findByItemId(
                itemId,
                authentication
        );
    }

    @PutMapping
    public MotoResponse update(
            @PathVariable Integer itemId,
            @Valid @RequestBody MotoCreateRequest request,
            Authentication authentication) {

        return motoService.update(
                itemId,
                request,
                authentication
        );
    }

}
