package org.example.diaport.controller;

import jakarta.validation.Valid;
import org.example.diaport.dto.request.PCCreateRequest;
import org.example.diaport.dto.response.PCResponse;
import org.example.diaport.service.PCService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/items/{itemId}/pc")
public class PCController {

    private final PCService pcService;

    public PCController(PCService pcService) {
        this.pcService = pcService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public PCResponse create(
            @PathVariable Integer itemId,
            @Valid @RequestBody PCCreateRequest request,
            Authentication authentication) {

        return pcService.create(
                itemId,
                request,
                authentication
        );
    }

    @GetMapping
    public PCResponse findByItemId(
            @PathVariable Integer itemId,
            Authentication authentication) {

        return pcService.findByItemId(
                itemId,
                authentication
        );
    }

    @PutMapping
    public PCResponse update(
            @PathVariable Integer itemId,
            @Valid @RequestBody PCCreateRequest request,
            Authentication authentication) {

        return pcService.update(
                itemId,
                request,
                authentication
        );
    }

}
