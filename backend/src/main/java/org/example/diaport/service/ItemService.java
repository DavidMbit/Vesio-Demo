package org.example.diaport.service;

import org.example.diaport.dto.request.ItemCreateRequest;
import org.example.diaport.dto.request.ItemUpdateRequest;
import org.example.diaport.exception.ForbiddenException;
import org.springframework.transaction.annotation.Transactional;
import org.example.diaport.entity.Category;
import org.example.diaport.entity.Item;
import org.example.diaport.entity.User;
import org.example.diaport.repository.CategoryRepository;
import org.example.diaport.repository.ItemRepository;
import org.example.diaport.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.example.diaport.dto.response.ItemResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
public class ItemService {

    private final ItemRepository itemRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ImageStorageService imageStorageService;


    public ItemService(ItemRepository itemRepository,
                       UserRepository userRepository,
                       CategoryRepository categoryRepository,
                       ImageStorageService imageStorageService) {

        this.itemRepository = itemRepository;
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.imageStorageService = imageStorageService;
    }


    public ItemResponse create(
            ItemCreateRequest request,
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        Category category = categoryRepository
                .findById(request.getCategoryId())
                .orElseThrow(() ->
                        new IllegalArgumentException("Categoria non trovata"));

        Item item = new Item();

        item.setUser(user);
        item.setCategory(category);
        item.setName(request.getName());
        item.setPrice(request.getPrice());
        item.setCondition(request.getCondition());
        item.setSourceUrl(request.getSourceUrl());
        item.setNotes(request.getNotes());

        Item savedItem = itemRepository.save(item);

        return new ItemResponse(
                savedItem.getId(),
                savedItem.getCategory().getId(),
                savedItem.getName(),
                savedItem.getPrice(),
                savedItem.getCondition(),
                savedItem.getSourceUrl(),
                savedItem.getNotes(),
                savedItem.getImageUrl()
        );
    }

    public List<ItemResponse> findAll(Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        return itemRepository.findAllByUser(user)
                .stream()
                .map(item -> new ItemResponse(
                        item.getId(),
                        item.getCategory().getId(),
                        item.getName(),
                        item.getPrice(),
                        item.getCondition(),
                        item.getSourceUrl(),
                        item.getNotes(),
                        item.getImageUrl()
                ))
                .toList();
    }

    public ItemResponse findById(
            Integer id,
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        Item item = itemRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Item non trovato"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new ForbiddenException("Non puoi accedere a questo item");
        }

        return new ItemResponse(
                item.getId(),
                item.getCategory().getId(),
                item.getName(),
                item.getPrice(),
                item.getCondition(),
                item.getSourceUrl(),
                item.getNotes(),
                item.getImageUrl()
        );
    }

    public void deleteById(Integer id, Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        Item item = itemRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Item non trovato"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new ForbiddenException("Non puoi eliminare questo item");
        }

        itemRepository.delete(item);
    }

    @Transactional
    public ItemResponse update(
            Integer id,
            ItemUpdateRequest request,
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        Item item = itemRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Item non trovato"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new ForbiddenException(
                    "Non puoi modificare questo item");
        }

        Category category = categoryRepository
                .findById(request.getCategoryId())
                .orElseThrow(() ->
                        new IllegalArgumentException("Categoria non trovata"));

        item.setCategory(category);
        item.setName(request.getName());
        item.setPrice(request.getPrice());
        item.setCondition(request.getCondition());
        item.setSourceUrl(request.getSourceUrl());
        item.setNotes(request.getNotes());

        Item updatedItem = itemRepository.save(item);

        return new ItemResponse(
                updatedItem.getId(),
                updatedItem.getCategory().getId(),
                updatedItem.getName(),
                updatedItem.getPrice(),
                updatedItem.getCondition(),
                updatedItem.getSourceUrl(),
                updatedItem.getNotes(),
                updatedItem.getImageUrl()
        );
    }

    public ItemResponse uploadImage(
            Integer id,
            MultipartFile image,
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        Item item = itemRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Item non trovato"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new ForbiddenException(
                    "Non puoi modificare questo item");
        }

        String imageUrl = imageStorageService.store(id, image);

        item.setImageUrl(imageUrl);

        Item updatedItem = itemRepository.save(item);

        return new ItemResponse(
                updatedItem.getId(),
                updatedItem.getCategory().getId(),
                updatedItem.getName(),
                updatedItem.getPrice(),
                updatedItem.getCondition(),
                updatedItem.getSourceUrl(),
                updatedItem.getNotes(),
                updatedItem.getImageUrl()
        );
    }

}