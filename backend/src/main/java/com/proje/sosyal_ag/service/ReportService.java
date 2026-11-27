package com.proje.sosyal_ag.service;

import java.util.List;

import com.proje.sosyal_ag.dto.request.ReportCreateRequest;
import com.proje.sosyal_ag.dto.response.ReportResponse;

public interface ReportService {
    // 1. Gönderi Şikayet Etme Kuralı
    ReportResponse reportPost(Long postId, ReportCreateRequest request, String reporterUsername);
    
    // 2. Kullanıcı Şikayet Etme Kuralı
    ReportResponse reportUser(String reportedUsername, ReportCreateRequest request, String reporterUsername);
    
    // 3. (Adminler için) Tüm Şikayetleri Görme Kuralı
    List<ReportResponse> getAllReports();

    //4.Admin Paneli
    ReportResponse updateReportStatus(Long reportId, String status);
    void deleteReportedPost(Long reportId);

    void banReportedUser(Long reportId);
}