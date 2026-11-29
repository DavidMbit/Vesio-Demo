package org.example.diaport.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Set;
import java.util.UUID;

@Service
public class ImageStorageService {

    private static final long MAX_FILE_SIZE = 5 * 1024 * 1024;

    private static final Set<String> ALLOWED_TYPES = Set.of(
            "image/jpeg",
            "image/png"
    );

    private final Path uploadDirectory;

    public ImageStorageService(
            @Value("${app.upload.dir:uploads}") String uploadDir) {

        this.uploadDirectory = Path.of(uploadDir)
                .toAbsolutePath()
                .normalize();
    }

    public String store(Integer itemId, MultipartFile image) {

        if (image == null || image.isEmpty()) {
            throw new IllegalArgumentException(
                    "Devi selezionare un'immagine");
        }

        if (image.getSize() > MAX_FILE_SIZE) {
            throw new IllegalArgumentException(
                    "L'immagine non può superare i 5 MB");
        }

        String contentType = image.getContentType();

        if (contentType == null ||
                !ALLOWED_TYPES.contains(contentType.toLowerCase())) {
            throw new IllegalArgumentException(
                    "Sono consentite solo immagini JPEG e PNG");
        }

        try {
            BufferedImage bufferedImage =
                    ImageIO.read(image.getInputStream());

            if (bufferedImage == null) {
                throw new IllegalArgumentException(
                        "Il file caricato non è un'immagine valida");
            }

            String extension = contentType.equalsIgnoreCase("image/png")
                    ? ".png"
                    : ".jpg";

            String filename = UUID.randomUUID() + extension;

            Path itemDirectory = uploadDirectory
                    .resolve("items")
                    .resolve(String.valueOf(itemId))
                    .normalize();

            if (!itemDirectory.startsWith(uploadDirectory)) {
                throw new IllegalArgumentException(
                        "Percorso immagine non valido");
            }

            Files.createDirectories(itemDirectory);

            Path destination = itemDirectory.resolve(filename);

            Files.write(destination, image.getBytes());

            return "/uploads/items/" + itemId + "/" + filename;

        } catch (IOException e) {
            throw new RuntimeException(
                    "Errore durante il salvataggio dell'immagine", e);
        }
    }
}