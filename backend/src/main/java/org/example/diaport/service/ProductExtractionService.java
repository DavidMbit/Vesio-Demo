package org.example.diaport.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.example.diaport.dto.response.ItemExtractionResponse;
import org.jsoup.Connection;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.net.InetAddress;
import java.net.URI;
import java.net.UnknownHostException;
import java.util.Locale;

@Service
public class ProductExtractionService {

    private static final int TIMEOUT_MS = 8_000;
    private static final int MAX_BODY_SIZE = 2 * 1024 * 1024;

    private final ObjectMapper objectMapper;

    public ProductExtractionService(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    public ItemExtractionResponse extract(String rawUrl) {
        URI uri = validateUrl(rawUrl);
        String url = uri.toString();

        try {
            Connection.Response response = Jsoup.connect(url)
                    .userAgent("Vesio/1.0")
                    .timeout(TIMEOUT_MS)
                    .maxBodySize(MAX_BODY_SIZE)
                    .followRedirects(false)
                    .ignoreHttpErrors(true)
                    .execute();

            int status = response.statusCode();

            if (status >= 300 && status < 400) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Il sito richiede un reindirizzamento."
                );
            }

            if (status < 200 || status >= 300) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_GATEWAY,
                        "Il sito non ha restituito una pagina valida."
                );
            }

            String contentType = response.contentType();

            if (contentType == null
                    || !contentType.toLowerCase(Locale.ROOT)
                    .contains("text/html")) {
                throw new ResponseStatusException(
                        HttpStatus.UNSUPPORTED_MEDIA_TYPE,
                        "L'URL non punta a una pagina HTML."
                );
            }

            Document document = response.parse();

            ProductData data = new ProductData();

            extractJsonLd(document, data);
            extractMetadata(document, data);
            extractHtmlFallbacks(document, data);

            return new ItemExtractionResponse(
                    clean(data.name),
                    clean(data.price),
                    url,
                    clean(data.imageUrl),
                    clean(data.brand),
                    clean(data.model)
            );

        } catch (ResponseStatusException exception) {
            throw exception;
        } catch (Exception exception) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY,
                    "Non è stato possibile analizzare la pagina."
            );
        }
    }

    private URI validateUrl(String rawUrl) {
        if (rawUrl == null || rawUrl.isBlank() || rawUrl.length() > 2048) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "URL mancante o non valido."
            );
        }

        final URI uri;

        try {
            uri = URI.create(rawUrl.trim()).normalize();
        } catch (IllegalArgumentException exception) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "URL non valido."
            );
        }

        String scheme = uri.getScheme();
        String host = uri.getHost();

        if (scheme == null
                || !(scheme.equalsIgnoreCase("http")
                || scheme.equalsIgnoreCase("https"))
                || host == null
                || uri.getUserInfo() != null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Sono consentiti soltanto URL HTTP o HTTPS pubblici."
            );
        }

        String normalizedHost = host.toLowerCase(Locale.ROOT);

        if (normalizedHost.equals("localhost")
                || normalizedHost.endsWith(".localhost")
                || normalizedHost.endsWith(".local")
                || normalizedHost.equals("metadata.google.internal")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Host non consentito."
            );
        }

        try {
            InetAddress[] addresses =
                    InetAddress.getAllByName(normalizedHost);

            if (addresses.length == 0) {
                throw new UnknownHostException();
            }

            for (InetAddress address : addresses) {
                if (!isPublicAddress(address)) {
                    throw new ResponseStatusException(
                            HttpStatus.BAD_REQUEST,
                            "L'URL punta a un indirizzo IP non pubblico."
                    );
                }
            }

        } catch (UnknownHostException exception) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Impossibile risolvere il dominio."
            );
        }

        return uri;
    }

    private boolean isPublicAddress(InetAddress address) {
        return !address.isAnyLocalAddress()
                && !address.isLoopbackAddress()
                && !address.isLinkLocalAddress()
                && !address.isSiteLocalAddress()
                && !address.isMulticastAddress();
    }

    private void extractJsonLd(Document document, ProductData data) {
        for (Element script :
                document.select("script[type=application/ld+json]")) {

            String json = script.data();

            if (json.isBlank()) {
                json = script.html();
            }

            try {
                JsonNode root = objectMapper.readTree(json);
                findProduct(root, data);
            } catch (Exception ignored) {
                // Un blocco JSON-LD non valido non blocca gli altri.
            }
        }
    }

    private void findProduct(JsonNode node, ProductData data) {
        if (node == null) {
            return;
        }

        if (node.isArray()) {
            for (JsonNode child : node) {
                findProduct(child, data);
            }
            return;
        }

        if (!node.isObject()) {
            return;
        }

        JsonNode type = node.get("@type");

        if (isProductType(type)) {
            fillIfMissing(data, "name", text(node, "name"));
            fillIfMissing(data, "brand", readBrand(node.get("brand")));
            fillIfMissing(data, "model", text(node, "model"));

            JsonNode image = node.get("image");

            if (image != null) {
                String imageUrl = image.isTextual()
                        ? image.asText()
                        : text(image, "url");

                fillIfMissing(data, "imageUrl", imageUrl);
            }

            JsonNode offers = node.get("offers");

            if (offers != null) {
                JsonNode offer = offers.isArray()
                        ? offers.path(0)
                        : offers;

                fillIfMissing(data, "price", text(offer, "price"));

                if (data.price == null) {
                    fillIfMissing(
                            data,
                            "price",
                            text(offer.path("priceSpecification"), "price")
                    );
                }
            }
        }

        node.fields().forEachRemaining(entry ->
                findProduct(entry.getValue(), data)
        );
    }

    private boolean isProductType(JsonNode type) {
        if (type == null) {
            return false;
        }

        if (type.isArray()) {
            for (JsonNode value : type) {
                if (isProductType(value)) {
                    return true;
                }
            }
            return false;
        }

        if (!type.isTextual()) {
            return false;
        }

        String value = type.asText();

        return value.equalsIgnoreCase("Product")
                || value.endsWith("/Product");
    }

    private String readBrand(JsonNode brand) {
        if (brand == null) {
            return null;
        }

        return brand.isTextual()
                ? brand.asText()
                : text(brand, "name");
    }

    private String text(JsonNode node, String field) {
        if (node == null) {
            return null;
        }

        JsonNode value = node.get(field);

        return value != null && value.isValueNode()
                ? value.asText()
                : null;
    }

    private void extractMetadata(Document document, ProductData data) {
        fillIfMissing(
                data,
                "name",
                document.select("meta[property=og:title]")
                        .attr("content")
        );

        fillIfMissing(
                data,
                "imageUrl",
                document.select("meta[property=og:image]")
                        .attr("content")
        );

        fillIfMissing(
                data,
                "price",
                document.select("meta[property=product:price:amount]")
                        .attr("content")
        );

        fillIfMissing(
                data,
                "price",
                document.select("meta[property=og:price:amount]")
                        .attr("content")
        );

        fillIfMissing(
                data,
                "brand",
                document.select("meta[property=product:brand]")
                        .attr("content")
        );
    }

    private void extractHtmlFallbacks(
            Document document,
            ProductData data
    ) {
        fillIfMissing(data, "name", document.title());

        fillIfMissing(
                data,
                "name",
                document.select("h1").first() == null
                        ? null
                        : document.select("h1").first().text()
        );

        fillIfMissing(
                data,
                "price",
                document.select("[itemprop=price]").attr("content")
        );

        fillIfMissing(
                data,
                "price",
                document.select("[itemprop=price]").text()
        );

        fillIfMissing(
                data,
                "imageUrl",
                document.select("[itemprop=image]").attr("content")
        );
    }

    private void fillIfMissing(
            ProductData data,
            String field,
            String value
    ) {
        if (value == null || value.isBlank()) {
            return;
        }

        switch (field) {
            case "name" ->
                    data.name = firstValue(data.name, value);
            case "price" ->
                    data.price = firstValue(data.price, value);
            case "imageUrl" ->
                    data.imageUrl = firstValue(data.imageUrl, value);
            case "brand" ->
                    data.brand = firstValue(data.brand, value);
            case "model" ->
                    data.model = firstValue(data.model, value);
            default -> {
                // Campo non gestito.
            }
        }
    }

    private String firstValue(String current, String candidate) {
        return current == null || current.isBlank()
                ? candidate.trim()
                : current;
    }

    private String clean(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }

    private static class ProductData {
        private String name;
        private String price;
        private String imageUrl;
        private String brand;
        private String model;
    }
}