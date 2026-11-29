package org.example.diaport.controller;

import jakarta.validation.Valid;
import org.example.diaport.dto.request.ItemCreateRequest;
import org.example.diaport.dto.request.ItemExtractionRequest;
import org.example.diaport.dto.response.ItemExtractionResponse;
import org.example.diaport.dto.response.ItemResponse;
import org.example.diaport.dto.request.ItemUpdateRequest;
import org.example.diaport.service.ItemService;
import org.example.diaport.service.ProductExtractionService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/items")
public class ItemController {

    private final ItemService itemService;
    private final ProductExtractionService productExtractionService;

    public ItemController(
            ItemService itemService,
            ProductExtractionService productExtractionService
    ) {
        this.itemService = itemService;
        this.productExtractionService = productExtractionService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ItemResponse create(
            @Valid @RequestBody ItemCreateRequest request,
            Authentication authentication) {

        return itemService.create(request, authentication);
    }

    @PostMapping("/{id}/image")
    public ItemResponse uploadImage(
            @PathVariable Integer id,
            @RequestParam("image") MultipartFile image,
            Authentication authentication) {

        return itemService.uploadImage(
                id,
                image,
                authentication
        );
    }

    @GetMapping
    public List<ItemResponse> findAll(Authentication authentication) {
        return itemService.findAll(authentication);
    }

    @GetMapping("/{id}")
    public ItemResponse findById(
            @PathVariable Integer id,
            Authentication authentication) {

        return itemService.findById(id, authentication);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
            @PathVariable Integer id,
            Authentication authentication) {

        itemService.deleteById(id, authentication);
    }

    @PutMapping("/{id}")
    public ItemResponse update(
            @PathVariable Integer id,
            @Valid @RequestBody ItemUpdateRequest request,
            Authentication authentication) {

        return itemService.update(
                id,
                request,
                authentication
        );
    }

    @PostMapping("/extract")
    public ResponseEntity<ItemExtractionResponse> extractItem(
            @Valid @RequestBody ItemExtractionRequest request
    ) {
        ItemExtractionResponse response =
                productExtractionService.extract(request.url());

        return ResponseEntity.ok(response);
    }
}