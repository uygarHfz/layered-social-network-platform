package com.proje.sosyal_ag.dto.response;

import java.time.LocalDateTime;
import java.util.List;

import com.proje.sosyal_ag.enums.PrivacyStatus;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CommunityResponse {
    private Long id;
    private String name;
    private String description;
    private String ownerUsername;
    private LocalDateTime createdAt;
    private String iconUrl; // Topluluk simgesi için URL
    private String bannerUrl; // Topluluk banner'ı için URL
    private int memberCount; // Üye sayısı
    private String slug; // URL için kullanılacak benzersiz tanımlayıcı
    private PrivacyStatus privacy; // Topluluk gizlilik durumu (PUBLIC, PRIVATE, SECRET)
    private String category; // Topluluk kategorisi
    private List<UserResponse> members; // Topluluk üyeleri (isteğe bağlı, performans için sınırlı sayıda gösterilebilir)
}
