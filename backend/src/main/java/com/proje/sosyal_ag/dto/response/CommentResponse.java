package com.proje.sosyal_ag.dto.response;

import java.time.LocalDateTime;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CommentResponse {
    private Long id;
    private String content;
    private String username;
    private Long postId;
    private LocalDateTime createdAt;
    private String fullName;
    private String profilePicture;
}