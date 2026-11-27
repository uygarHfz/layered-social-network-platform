package com.proje.sosyal_ag.dto.response;

import java.time.LocalDateTime;
import java.util.List;
import lombok.*;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class PostResponse {
    private Long id;
    private Long userId;
    private Long communityOwnerId;
    private String fullName;
    private String content;
    private String mediaUrl;
    private String username;
    private LocalDateTime createdAt;
    private Long communityId;
    private String communityName;
    private String profilePicture;
    private int likeCount;
    private boolean isLiked;
    private boolean isSaved;
    private int commentCount;
    private List<CommentResponse> comments;
}