package com.proje.sosyal_ag.model;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import com.proje.sosyal_ag.enums.PrivacyStatus;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "communities", indexes = {
        @Index(name = "idx_community_slug", columnList = "slug")
})
@Data
public class Community {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 100)
    private String name;

    @Column(nullable = false, unique = true)
    private String slug;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(length = 50)
    private String category;

    private String iconUrl;
    private String bannerUrl;

    @Enumerated(EnumType.STRING)
    private PrivacyStatus privacy = PrivacyStatus.PUBLIC;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "owner_id", nullable = false)
    private User owner;

    @OneToMany(mappedBy = "community", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<CommunityMember> members = new ArrayList<>();

    private Integer memberCount = 0;

    @Column(updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}