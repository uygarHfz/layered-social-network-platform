package com.proje.sosyal_ag.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ReportCreateRequest {

    @NotBlank(message = "Lütfen bir şikayet sebebi belirtin!")
    private String reason;
    private String description;
}
