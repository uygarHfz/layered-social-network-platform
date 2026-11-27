package com.proje.sosyal_ag.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import com.proje.sosyal_ag.model.Message;
import com.proje.sosyal_ag.repository.MessageRepository;

import java.time.LocalDateTime;

@Controller
@RequiredArgsConstructor
public class ChatController {

    private final SimpMessagingTemplate messagingTemplate;
    private final MessageRepository messageRepository;

    @MessageMapping("/chat.send")
    public void processMessage(@Payload Message chatMessage) {
        // Mesaj zamanını sunucu tarafında set ediyoruz
        chatMessage.setSentAt(LocalDateTime.now());
        chatMessage.setIsRead(false);

        // 1. Mesajı veritabanına kaydet
        Message savedMessage = messageRepository.save(chatMessage);

        // 2. Mesajı sadece alıcının dinlediği kanala gönder
        // Frontend şu kanalı dinliyor olmalı: /user/{receiverId}/queue/messages
        messagingTemplate.convertAndSendToUser(
                String.valueOf(chatMessage.getReceiverId()),
                "/queue/messages",
                savedMessage);
    }
}