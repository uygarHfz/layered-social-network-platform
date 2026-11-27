package com.proje.sosyal_ag.controller;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.proje.sosyal_ag.dto.response.ChatListResponse;
import com.proje.sosyal_ag.dto.response.MessageResponse;
import com.proje.sosyal_ag.model.Message;
import com.proje.sosyal_ag.model.User;
import com.proje.sosyal_ag.repository.MessageRepository;
import com.proje.sosyal_ag.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class MessageController {

    private final MessageRepository messageRepository;
    private final UserRepository userRepository; 

    // 1. İki kişi arasındaki sohbet geçmişini çeken API (400 Hatası Çözüldü!)
    @GetMapping("/{senderId}/{receiverId}")
    @Transactional(readOnly = true) 
    public ResponseEntity<List<MessageResponse>> getChatHistory(
            @PathVariable("senderId") Long senderId,     // DÜZELTME: Java 21 için isim eklendi
            @PathVariable("receiverId") Long receiverId) { // DÜZELTME: Java 21 için isim eklendi

        List<Message> history = messageRepository
                .findBySenderIdAndReceiverIdOrSenderIdAndReceiverIdOrderBySentAtAsc(
                        senderId, receiverId, receiverId, senderId);

        List<MessageResponse> dtoList = history.stream().map(msg -> {
            MessageResponse response = new MessageResponse();
            response.setId(msg.getId());
            response.setSenderId(msg.getSenderId());
            response.setReceiverId(msg.getReceiverId());
            response.setContent(msg.getContent());
            response.setSentAt(msg.getSentAt());
            return response;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(dtoList);
    }

    // 2. WhatsApp Gelen Kutusu (Son Konuşulanlar Listesi)
    @GetMapping("/user/{userId}/recent")
    @Transactional(readOnly = true)
    public ResponseEntity<List<ChatListResponse>> getRecentChats(
            @PathVariable("userId") Long userId) {      // DÜZELTME: Java 21 için isim eklendi
        
        List<Message> allMessages = messageRepository.findBySenderIdOrReceiverIdOrderBySentAtDesc(userId, userId);
        
        List<ChatListResponse> chatList = new ArrayList<>();
        Set<Long> processedUserIds = new HashSet<>(); 
        
        for (Message msg : allMessages) {
            Long otherUserId = msg.getSenderId().equals(userId) ? msg.getReceiverId() : msg.getSenderId();
            
            if (!processedUserIds.contains(otherUserId)) {
                
                User otherUser = userRepository.findById(otherUserId).orElse(null);
                
                if (otherUser != null) {
                    ChatListResponse item = new ChatListResponse();
                    item.setUserId(otherUser.getId());
                    item.setUsername(otherUser.getUsername());
                    item.setFullName(otherUser.getFullName());
                    item.setProfilePicture(otherUser.getProfilePicture());
                    item.setLastMessage(msg.getContent());
                    item.setLastMessageTime(msg.getSentAt());
                    
                    chatList.add(item);
                    processedUserIds.add(otherUserId); 
                }
            }
        }
        
        return ResponseEntity.ok(chatList);
    }

    // 3. YENİ EKLENEN: Emirhan'ın Acil Durum Kapısı (/send)
    // Eğer WebSocket tünelinden mesaj atamazsa, klasik Axios POST ile buraya atsın, %100 çalışır!
    @PostMapping("/send")
    @Transactional
    public ResponseEntity<MessageResponse> sendMessage(@RequestBody java.util.Map<String, Object> payload) {
        // Log atalım ki terminalde görelim kargo gelmiş mi
        System.out.println("GELEN KARGO: " + payload);
        
        Message message = new Message();
        message.setSenderId(Long.valueOf(payload.get("senderId").toString()));
        message.setReceiverId(Long.valueOf(payload.get("receiverId").toString()));
        message.setContent(payload.get("content").toString());
        message.setSentAt(LocalDateTime.now());
        
        Message savedMessage = messageRepository.save(message);
        
        MessageResponse response = new MessageResponse();
        response.setId(savedMessage.getId());
        response.setSenderId(savedMessage.getSenderId());
        response.setReceiverId(savedMessage.getReceiverId());
        response.setContent(savedMessage.getContent());
        response.setSentAt(savedMessage.getSentAt());
        
        return ResponseEntity.ok(response);
    }
}