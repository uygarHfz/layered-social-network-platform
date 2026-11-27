package com.proje.sosyal_ag.service; // Paket adını kendi yapınıza göre kontrol edin

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class FileService {

    // YENİ: Projenin çalıştığı ana dizinin içine "uploads/posts" adında bir klasör açar.
    // İşletim sistemi ne olursa olsun (Ubuntu, Mac, Windows) tıkır tıkır çalışır!
    private final String uploadDir = System.getProperty("user.dir") + "/uploads/posts/";

    public String saveFile(MultipartFile file) throws IOException {
        
        // 1. Klasör yoksa oluştur
        File directory = new File(uploadDir);
        if (!directory.exists()) {
            directory.mkdirs();
        }

        // 2. Benzersiz isim oluştur (UUID + orijinal isim)
        // Boşluklu dosya isimleri ilerde web'de sorun yaratır, boşlukları tireye (-) çeviriyoruz.
        String originalFileName = file.getOriginalFilename().replaceAll("\\s+", "-");
        String fileName = UUID.randomUUID().toString() + "_" + originalFileName;

        // 3. Dosyayı fiziksel olarak kaydet
        Path path = Paths.get(uploadDir + fileName);
        Files.write(path, file.getBytes());

        // 4. Veritabanına kaydedilecek URL yolunu dön
        return "/uploads/posts/" + fileName;
    }
}