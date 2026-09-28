package org.example.diaport.controller;

import org.example.diaport.dto.request.ChatAdviceRequest;
import org.example.diaport.service.OllamaAdviceService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "*")
public class ChatController {

    private final OllamaAdviceService ollamaAdviceService;

    public ChatController(OllamaAdviceService ollamaAdviceService) {
        this.ollamaAdviceService = ollamaAdviceService;
    }

    @PostMapping("/advice")
    public Map<String, Object> advice(@RequestBody ChatAdviceRequest request) {
        String answer = ollamaAdviceService.askAdvice(request);
        return Map.of("answer", answer);
    }
}
