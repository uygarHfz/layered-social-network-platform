package com.proje.sosyal_ag.dto.response;

import java.time.LocalDateTime;

public class ChatListResponse {
    private Long userId; // Karşıdaki kişinin ID'si
    private String username;
    private String fullName;
    private String profilePicture;
    private String lastMessage; // Ekranda görünecek o son mesaj ("Naber kanka?" vb.)
    private LocalDateTime lastMessageTime;

    // Boş Constructor
    public ChatListResponse() {}

    // Getter ve Setter'lar
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getProfilePicture() { return profilePicture; }
    public void setProfilePicture(String profilePicture) { this.profilePicture = profilePicture; }

    public String getLastMessage() { return lastMessage; }
    public void setLastMessage(String lastMessage) { this.lastMessage = lastMessage; }

    public LocalDateTime getLastMessageTime() { return lastMessageTime; }
    public void setLastMessageTime(LocalDateTime lastMessageTime) { this.lastMessageTime = lastMessageTime; }
}