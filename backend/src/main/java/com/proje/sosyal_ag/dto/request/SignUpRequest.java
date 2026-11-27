// Neden doğrudan User sınıfını kullanmıyoruz? Çünkü React'in bize göndereceği veri ile bizim veritabanına kaydedeceğimiz veri aynı değil (Örneğin şifreyi açık metin olarak alacağız ama veritabanına şifreleyerek kaydedeceğiz, ayrıca ID veya oluşturulma tarihi gibi bilgileri React bize göndermeyecek).

package com.proje.sosyal_ag.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data // Lombok: Getter, Setter, toString metodlarını otomatik yazar
public class SignUpRequest {

    // Validation (Doğrulama) bağımlılığı tam olarak burada devreye giriyor! --> (@NotBlank, @Email, @Size). React bize yanlış formatta bir mail (örn: mertcan@.com) veya 2 karakterli kısa bir şifre gönderirse, bu etiketler sayesinde veriler daha Controller katmanından girmeden hata vericek.

    @NotBlank(message = "Kullanıcı adı boş bırakılamaz!")
    @Size(min = 3, max = 50, message = "Kullanıcı adı 3 ile 50 karakter arasında olmalıdır!")
    private String username;

    @NotBlank(message = "E-posta alanı boş bırakılamaz!")
    @Email(message = "Lütfen geçerli bir e-posta adresi giriniz!")
    private String email;

    @NotBlank(message = "Şifre boş bırakılamaz!")
    @Size(min = 6, max = 40, message = "Şifreniz en az 6 karakter olmalıdır!")
    private String password;
    
    // YENİ EKLENEN
    @jakarta.validation.constraints.NotBlank(message = "Ad Soyad alanı boş bırakılamaz!")
    private String fullName;
}

