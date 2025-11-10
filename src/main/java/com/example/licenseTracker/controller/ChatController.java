package com.example.licenseTracker.controller;

import com.example.licenseTracker.ai.ChatAssistant;
import com.example.licenseTracker.dto.ChatRequestDto;
import com.example.licenseTracker.dto.ChatResponseDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
@Slf4j
@PreAuthorize("hasAnyRole('ADMIN','COMPLIANCE_OFFICER','PROCUREMENT_LEAD','PRODUCT_OWNER')")
public class ChatController {

    private final ChatAssistant chatAssistant;

    @PostMapping("/message")
    public ResponseEntity<ChatResponseDto> sendMessage(@RequestBody ChatRequestDto request) {
        try {
            // If you have user authentication, you would get the user ID here.
            // For now, we'll use the chatId from the request or generate a new one.
            String chatId = (request.getChatId() != null && !request.getChatId().isBlank())
                    ? request.getChatId()
                    : UUID.randomUUID().toString();

            log.info("Processing chat message for chatId: {}", chatId);
            String response = chatAssistant.chat(chatId, request.getMessage());
            log.info("AI response generated for chatId: {}", chatId);

            return ResponseEntity.ok(new ChatResponseDto(response, chatId));
        } catch (Exception e) {
            log.error("Error processing chat message", e);
            return ResponseEntity.status(500).body(new ChatResponseDto("Sorry, an error occurred.", null));
        }
    }
}