package com.proje.sosyal_ag.controller;

import java.security.Principal;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.proje.sosyal_ag.dto.request.ReportCreateRequest;
import com.proje.sosyal_ag.dto.response.ReportResponse;
import com.proje.sosyal_ag.service.ReportService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @PostMapping("/posts/{postId}")
    public ResponseEntity<ReportResponse> reportPost(
            @PathVariable Long postId,
            @Valid @RequestBody ReportCreateRequest request,
            Principal principal) {
        ReportResponse response = reportService.reportPost(postId, request, principal.getName());
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/users/{username}")
    public ResponseEntity<ReportResponse> reportUser(
            @PathVariable String username,
            @Valid @RequestBody ReportCreateRequest request,
            Principal principal) {
        ReportResponse response = reportService.reportUser(username, request, principal.getName());
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<List<ReportResponse>> getAllReports() {
        return ResponseEntity.ok(reportService.getAllReports());
    }

    @PreAuthorize("hasRole('SUPER_ADMIN')")
    @PutMapping("/{id}/status")
    public ResponseEntity<ReportResponse> updateReportStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        return ResponseEntity.ok(reportService.updateReportStatus(id, status));
    }

    
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    @DeleteMapping("/{id}/delete-post")
    public ResponseEntity<String> deleteReportedPost(@PathVariable Long id) {
        reportService.deleteReportedPost(id);
        return ResponseEntity.ok("Gönderi başarıyla silindi ve dosya ÇÖZÜLDÜ (RESOLVED) olarak kapatıldı! 🚔");
    }

    
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    @PostMapping("/{id}/ban-user")
    public ResponseEntity<String> banReportedUser(@PathVariable Long id) {
        reportService.banReportedUser(id);
        return ResponseEntity.ok("Kullanıcı sistemden uzaklaştırıldı ve dosya kapatıldı! 🔨");
    }

   
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    @PutMapping("/{id}/dismiss")
    public ResponseEntity<String> dismissReport(@PathVariable Long id) {
        // Status'u REJECTED (veya CLOSED) yapıyoruz
        reportService.updateReportStatus(id, "REJECTED"); 
        return ResponseEntity.ok("Şikayet asılsız bulundu ve dosya kapatıldı. 📁");
    }
}