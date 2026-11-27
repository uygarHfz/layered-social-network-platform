package com.proje.sosyal_ag.dto.response;

import java.time.LocalDateTime;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ReportResponse {
    private Long id;
    private String reporterUsername;
    private Long reportedPostId;
    private Long reportedUserId;
    private String reportedUsername;
    private String reason;
    private String description;
    private String status;
    private LocalDateTime createdAt;
}