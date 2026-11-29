package org.example.diaport.service;

import org.example.diaport.dto.request.PCCreateRequest;
import org.example.diaport.dto.response.PCResponse;
import org.example.diaport.entity.Item;
import org.example.diaport.entity.PC;
import org.example.diaport.entity.User;
import org.example.diaport.exception.ForbiddenException;
import org.example.diaport.repository.ItemRepository;
import org.example.diaport.repository.PCRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PCService {

    private final PCRepository pcRepository;
    private final ItemRepository itemRepository;

    public PCService(PCRepository pcRepository,
                     ItemRepository itemRepository) {
        this.pcRepository = pcRepository;
        this.itemRepository = itemRepository;
    }

    @Transactional
    public PCResponse create(
            Integer itemId,
            PCCreateRequest request,
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        Item item = itemRepository.findById(itemId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Item non trovato"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new ForbiddenException(
                    "Non puoi modificare questo item");
        }

        if (pcRepository.existsById(itemId)) {
            throw new IllegalArgumentException(
                    "Questo item ha gia una configurazione PC");
        }

        PC pc = new PC();

        pc.setItem(item);
        pc.setBrand(request.getBrand());
        pc.setModel(request.getModel());
        pc.setPcType(request.getPcType());
        pc.setCpu(request.getCpu());
        pc.setGpu(request.getGpu());
        pc.setRam(request.getRam());
        pc.setStorage(request.getStorage());
        pc.setStorageType(request.getStorageType());
        pc.setScreenSize(request.getScreenSize());
        pc.setResolution(request.getResolution());
        pc.setOperatingSystem(request.getOperatingSystem());
        pc.setPsu(request.getPsu());

        PC savedPc = pcRepository.save(pc);

        return new PCResponse(
                savedPc.getItemId(),
                savedPc.getBrand(),
                savedPc.getModel(),
                savedPc.getPcType(),
                savedPc.getCpu(),
                savedPc.getGpu(),
                savedPc.getRam(),
                savedPc.getStorage(),
                savedPc.getStorageType(),
                savedPc.getScreenSize(),
                savedPc.getResolution(),
                savedPc.getOperatingSystem(),
                savedPc.getPsu()
        );
    }

    public PCResponse findByItemId(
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

        PC pc = pcRepository.findById(itemId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Configurazione PC non trovata"));

        return new PCResponse(
                pc.getItemId(),
                pc.getBrand(),
                pc.getModel(),
                pc.getPcType(),
                pc.getCpu(),
                pc.getGpu(),
                pc.getRam(),
                pc.getStorage(),
                pc.getStorageType(),
                pc.getScreenSize(),
                pc.getResolution(),
                pc.getOperatingSystem(),
                pc.getPsu()
        );
    }

    @Transactional
    public PCResponse update(
            Integer itemId,
            PCCreateRequest request,
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        Item item = itemRepository.findById(itemId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Item non trovato"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new ForbiddenException(
                    "Non puoi modificare questo item");
        }

        PC pc = pcRepository.findById(itemId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Configurazione PC non trovata"));

        pc.setBrand(request.getBrand());
        pc.setModel(request.getModel());
        pc.setPcType(request.getPcType());
        pc.setCpu(request.getCpu());
        pc.setGpu(request.getGpu());
        pc.setRam(request.getRam());
        pc.setStorage(request.getStorage());
        pc.setStorageType(request.getStorageType());
        pc.setScreenSize(request.getScreenSize());
        pc.setResolution(request.getResolution());
        pc.setOperatingSystem(request.getOperatingSystem());
        pc.setPsu(request.getPsu());

        PC updatedPC = pcRepository.save(pc);

        return new PCResponse(
                updatedPC.getItemId(),
                updatedPC.getBrand(),
                updatedPC.getModel(),
                updatedPC.getPcType(),
                updatedPC.getCpu(),
                updatedPC.getGpu(),
                updatedPC.getRam(),
                updatedPC.getStorage(),
                updatedPC.getStorageType(),
                updatedPC.getScreenSize(),
                updatedPC.getResolution(),
                updatedPC.getOperatingSystem(),
                updatedPC.getPsu()
        );
    }

}



