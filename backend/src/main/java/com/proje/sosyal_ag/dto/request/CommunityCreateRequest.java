package com.proje.sosyal_ag.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CommunityCreateRequest {

    @NotBlank(message = "Topluluk adı boş olamaz!")
    private String name;

    private String description;

    private String slug;

    private String category;
}