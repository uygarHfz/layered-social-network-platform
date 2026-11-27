package com.proje.sosyal_ag.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CommentCreateRequest {

    @NotBlank(message = "Yorum içeriği boş olamaz!")
    private String content; 

}