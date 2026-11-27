package com.proje.sosyal_ag.dto.response;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserResponse {
    private Long id;
    private String fullName;
    private String username;
    private String email;
    private String profilePicture;
    private String bio;
    private String role;
    private String status;
    private LocalDateTime createdAt;
    private String communityRole; 
}