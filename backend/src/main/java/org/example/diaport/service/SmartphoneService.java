package org.example.diaport.service;

import org.example.diaport.dto.request.SmartphoneCreateRequest;
import org.example.diaport.dto.response.SmartphoneResponse;
import org.example.diaport.entity.Item;
import org.example.diaport.entity.Smartphone;
import org.example.diaport.entity.User;
import org.example.diaport.exception.ForbiddenException;
import org.example.diaport.repository.ItemRepository;
import org.example.diaport.repository.SmartphoneRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SmartphoneService {

    private final SmartphoneRepository smartphoneRepository;
    private final ItemRepository itemRepository;

    public SmartphoneService(SmartphoneRepository smartphoneRepository,
                             ItemRepository itemRepository) {
        this.smartphoneRepository = smartphoneRepository;
        this.itemRepository = itemRepository;
    }

    @Transactional
    public SmartphoneResponse create(
            Integer itemId,
            SmartphoneCreateRequest request,
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        Item item = itemRepository.findById(itemId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Item non trovato"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new ForbiddenException(
                    "Non puoi modificare questo item");
        }

        if (smartphoneRepository.existsById(itemId)) {
            throw new IllegalArgumentException(
                    "Questo item ha gia una configurazione smartphone");
        }

        Smartphone smartphone = new Smartphone();

        smartphone.setItem(item);
        smartphone.setBrand(request.getBrand());
        smartphone.setModel(request.getModel());
        smartphone.setRam(request.getRam());
        smartphone.setStorage(request.getStorage());
        smartphone.setScreenSize(request.getScreenSize());
        smartphone.setResolution(request.getResolution());
        smartphone.setOperatingSystem(request.getOperatingSystem());
        smartphone.setBatteryCapacity(request.getBatteryCapacity());
        smartphone.setMainCamera(request.getMainCamera());
        smartphone.setFrontCamera(request.getFrontCamera());
        smartphone.setNetwork(request.getNetwork());

        Smartphone savedSmartphone = smartphoneRepository.save(smartphone);

        return new SmartphoneResponse(
                savedSmartphone.getItemId(),
                savedSmartphone.getBrand(),
                savedSmartphone.getModel(),
                savedSmartphone.getRam(),
                savedSmartphone.getStorage(),
                savedSmartphone.getScreenSize(),
                savedSmartphone.getResolution(),
                savedSmartphone.getOperatingSystem(),
                savedSmartphone.getBatteryCapacity(),
                savedSmartphone.getMainCamera(),
                savedSmartphone.getFrontCamera(),
                savedSmartphone.getNetwork()
        );
    }

    public SmartphoneResponse findByItemId(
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

        Smartphone smartphone = smartphoneRepository.findById(itemId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Configurazione smartphone non trovata"));

        return new SmartphoneResponse(
                smartphone.getItemId(),
                smartphone.getBrand(),
                smartphone.getModel(),
                smartphone.getRam(),
                smartphone.getStorage(),
                smartphone.getScreenSize(),
                smartphone.getResolution(),
                smartphone.getOperatingSystem(),
                smartphone.getBatteryCapacity(),
                smartphone.getMainCamera(),
                smartphone.getFrontCamera(),
                smartphone.getNetwork()
        );
    }

    @Transactional
    public SmartphoneResponse update(
            Integer itemId,
            SmartphoneCreateRequest request,
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        Item item = itemRepository.findById(itemId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Item non trovato"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new ForbiddenException(
                    "Non puoi modificare questo item");
        }

        Smartphone smartphone = smartphoneRepository.findById(itemId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Configurazione smartphone non trovata"));

        smartphone.setBrand(request.getBrand());
        smartphone.setModel(request.getModel());
        smartphone.setRam(request.getRam());
        smartphone.setStorage(request.getStorage());
        smartphone.setScreenSize(request.getScreenSize());
        smartphone.setResolution(request.getResolution());
        smartphone.setOperatingSystem(request.getOperatingSystem());
        smartphone.setBatteryCapacity(request.getBatteryCapacity());
        smartphone.setMainCamera(request.getMainCamera());
        smartphone.setFrontCamera(request.getFrontCamera());
        smartphone.setNetwork(request.getNetwork());

        Smartphone updatedSmartphone = smartphoneRepository.save(smartphone);

        return new SmartphoneResponse(
                updatedSmartphone.getItemId(),
                updatedSmartphone.getBrand(),
                updatedSmartphone.getModel(),
                updatedSmartphone.getRam(),
                updatedSmartphone.getStorage(),
                updatedSmartphone.getScreenSize(),
                updatedSmartphone.getResolution(),
                updatedSmartphone.getOperatingSystem(),
                updatedSmartphone.getBatteryCapacity(),
                updatedSmartphone.getMainCamera(),
                updatedSmartphone.getFrontCamera(),
                updatedSmartphone.getNetwork()
        );
    }

}
