package org.example.diaport.service;

import org.example.diaport.dto.request.MotoCreateRequest;
import org.example.diaport.dto.response.MotoResponse;
import org.example.diaport.entity.Item;
import org.example.diaport.entity.Moto;
import org.example.diaport.entity.User;
import org.example.diaport.exception.ForbiddenException;
import org.example.diaport.repository.ItemRepository;
import org.example.diaport.repository.MotoRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class MotoService {

    private final MotoRepository motoRepository;
    private final ItemRepository itemRepository;

    public MotoService(MotoRepository motoRepository,
                       ItemRepository itemRepository) {
        this.motoRepository = motoRepository;
        this.itemRepository = itemRepository;
    }

    @Transactional
    public MotoResponse create(
            Integer itemId,
            MotoCreateRequest request,
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        Item item = itemRepository.findById(itemId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Item non trovato"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new ForbiddenException(
                    "Non puoi modificare questo item");
        }

        if (motoRepository.existsById(itemId)) {
            throw new IllegalArgumentException(
                    "Questo item ha gia una configurazione moto");
        }

        Moto moto = new Moto();

        moto.setItem(item);
        moto.setBrand(request.getBrand());
        moto.setModel(request.getModel());
        moto.setYear(request.getYear());
        moto.setKm(request.getKm());
        moto.setFuelType(request.getFuelType());
        moto.setEngineDisplacement(request.getEngineDisplacement());
        moto.setHorsepower(request.getHorsepower());
        moto.setTransmission(request.getTransmission());
        moto.setBikeType(request.getBikeType());
        moto.setConsumption(request.getConsumption());

        Moto savedMoto = motoRepository.save(moto);

        return new MotoResponse(
                savedMoto.getItemId(),
                savedMoto.getBrand(),
                savedMoto.getModel(),
                savedMoto.getYear(),
                savedMoto.getKm(),
                savedMoto.getFuelType(),
                savedMoto.getEngineDisplacement(),
                savedMoto.getHorsepower(),
                savedMoto.getTransmission(),
                savedMoto.getBikeType(),
                savedMoto.getConsumption()
        );
    }

    public MotoResponse findByItemId(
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

        Moto moto = motoRepository.findById(itemId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Configurazione moto non trovata"));

        return new MotoResponse(
                moto.getItemId(),
                moto.getBrand(),
                moto.getModel(),
                moto.getYear(),
                moto.getKm(),
                moto.getFuelType(),
                moto.getEngineDisplacement(),
                moto.getHorsepower(),
                moto.getTransmission(),
                moto.getBikeType(),
                moto.getConsumption()
        );
    }

    @Transactional
    public MotoResponse update(
            Integer itemId,
            MotoCreateRequest request,
            Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        Item item = itemRepository.findById(itemId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Item non trovato"));

        if (!item.getUser().getId().equals(user.getId())) {
            throw new ForbiddenException(
                    "Non puoi modificare questo item");
        }

        Moto moto = motoRepository.findById(itemId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Configurazione moto non trovata"));

        moto.setBrand(request.getBrand());
        moto.setModel(request.getModel());
        moto.setYear(request.getYear());
        moto.setKm(request.getKm());
        moto.setFuelType(request.getFuelType());
        moto.setEngineDisplacement(request.getEngineDisplacement());
        moto.setHorsepower(request.getHorsepower());
        moto.setTransmission(request.getTransmission());
        moto.setBikeType(request.getBikeType());
        moto.setConsumption(request.getConsumption());

        Moto updatedMoto = motoRepository.save(moto);

        return new MotoResponse(
                updatedMoto.getItemId(),
                updatedMoto.getBrand(),
                updatedMoto.getModel(),
                updatedMoto.getYear(),
                updatedMoto.getKm(),
                updatedMoto.getFuelType(),
                updatedMoto.getEngineDisplacement(),
                updatedMoto.getHorsepower(),
                updatedMoto.getTransmission(),
                updatedMoto.getBikeType(),
                updatedMoto.getConsumption()
        );
    }

}
