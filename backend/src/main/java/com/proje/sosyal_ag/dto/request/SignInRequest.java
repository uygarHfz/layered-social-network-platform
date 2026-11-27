package com.proje.sosyal_ag.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class SignInRequest {

    @NotBlank(message = "E-posta alanı boş bırakılamaz!")
    @Email(message = "Geçerli bir e-posta adresi giriniz!")
    private String email;

    @NotBlank(message = "Şifre boş bırakılamaz!")
    private String password;
}
