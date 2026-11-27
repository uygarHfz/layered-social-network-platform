package com.proje.sosyal_ag.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class PostCreateRequest {

    @NotBlank(message = "Gönderi içeriği boş olamaz!")
    private String content;
    private Long communityId;
}