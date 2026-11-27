package com.proje.sosyal_ag.service.implementation;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.proje.sosyal_ag.dto.request.ReportCreateRequest;
import com.proje.sosyal_ag.dto.response.ReportResponse;
import com.proje.sosyal_ag.model.Post;
import com.proje.sosyal_ag.model.Report;
import com.proje.sosyal_ag.model.User;
import com.proje.sosyal_ag.repository.CommentRepository;
import com.proje.sosyal_ag.repository.PostLikeRepository;
import com.proje.sosyal_ag.repository.PostRepository;
import com.proje.sosyal_ag.repository.ReportRepository;
import com.proje.sosyal_ag.repository.SavedPostRepository;
import com.proje.sosyal_ag.repository.UserRepository;
import com.proje.sosyal_ag.service.ReportService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ReportServiceImpl implements ReportService {

    private final ReportRepository reportRepository;
    private final UserRepository userRepository;
    private final PostRepository postRepository;
    private final CommentRepository commentRepository;
    private final PostLikeRepository postLikeRepository;
    private final SavedPostRepository savedPostRepository;
    private final com.proje.sosyal_ag.service.UserService userService;

    @Override
    @Transactional
    public ReportResponse reportPost(Long postId, ReportCreateRequest request, String reporterUsername) {
        User reporter = userRepository.findByUsername(reporterUsername)
                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı!"));

        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Şikayet edilecek gönderi bulunamadı!"));

        if (post.getUser().getUsername().equals(reporterUsername)) {
            throw new RuntimeException("Kendi gönderinizi şikayet edemezsiniz!");
        }

        Report report = new Report();
        report.setReporter(reporter);
        report.setReportedPost(post);
        // KRİTİK EKSİK BURASIYDI: Şikayet edilen postun sahibini de setliyoruz
        report.setReportedUser(post.getUser());
        report.setReason(request.getReason());
        report.setDescription(request.getDescription());
        report.setStatus("PENDING");

        Report savedReport = reportRepository.save(report);
        return mapToResponse(savedReport);
    }

    @Override
    @Transactional
    public ReportResponse reportUser(String reportedUsername, ReportCreateRequest request, String reporterUsername) {
        User reporter = userRepository.findByUsername(reporterUsername)
                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı!"));

        User reportedUser = userRepository.findByUsername(reportedUsername)
                .orElseThrow(() -> new RuntimeException("Şikayet edilecek kullanıcı bulunamadı!"));

        if (reporterUsername.equals(reportedUsername)) {
            throw new RuntimeException("Kendinizi şikayet edemezsiniz!");
        }

        Report report = new Report();
        report.setReporter(reporter);
        report.setReportedUser(reportedUser);
        report.setReason(request.getReason());
        report.setDescription(request.getDescription()); // Description eklendi
        report.setStatus("PENDING");

        Report savedReport = reportRepository.save(report);
        return mapToResponse(savedReport);
    }

    @Override
    public List<ReportResponse> getAllReports() {
        return reportRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public ReportResponse updateReportStatus(Long reportId, String status) {
        Report report = reportRepository.findById(reportId)
                .orElseThrow(() -> new RuntimeException("Şikayet bulunamadı!"));

        report.setStatus(status.toUpperCase());
        Report updatedReport = reportRepository.save(report);

        return mapToResponse(updatedReport);
    }

    @Override
    @Transactional
    public void deleteReportedPost(Long reportId) {
        Report report = reportRepository.findById(reportId)
                .orElseThrow(() -> new RuntimeException("Şikayet bulunamadı!"));

        Post post = report.getReportedPost();
        if (post == null) {
            throw new RuntimeException("Bu şikayet bir gönderiye ait değil!");
        }

        List<Report> relatedReports = reportRepository.findByReportedPost(post);
        for (Report r : relatedReports) {
            r.setReportedPost(null);
            r.setStatus("RESOLVED");
            reportRepository.save(r);
        }

        commentRepository.deleteAllByPost(post);
        postLikeRepository.deleteAllByPost(post);
        savedPostRepository.deleteAllByPost(post);

        postRepository.delete(post);
    }
    
    
    @Override
    @Transactional
    public void banReportedUser(Long reportId) {
        // 1. Şikayet dosyasını bul
        Report report = reportRepository.findById(reportId)
                .orElseThrow(() -> new RuntimeException("Şikayet dosyası bulunamadı!"));

        // 2. Şikayet edilen kullanıcıyı tespit et
        User reportedUser = report.getReportedUser();
        
        // 🚀 ESKİ RAPORLAR İÇİN KURTARICI: Eğer reportedUser null ise, postun sahibini bul!
        if (reportedUser == null && report.getReportedPost() != null) {
            reportedUser = report.getReportedPost().getUser();
        }

        // Hala null ise işlemi durdur (Hata fırlat)
        if (reportedUser == null) {
            throw new RuntimeException("Hata: Bu şikayete bağlı bir kullanıcı bulunamadı!");
        }

        // 3. Kullanıcıyı sistemden global olarak kısıtla
        userService.banUser(reportedUser.getId());

        // 4. İnfaz gerçekleşti, şikayet dosyasını "ÇÖZÜLDÜ" olarak kapat
        report.setStatus("RESOLVED");
        reportRepository.save(report);
    }

    private ReportResponse mapToResponse(Report report) {
        return ReportResponse.builder()
                .id(report.getId())
                .reporterUsername(report.getReporter().getUsername())
                .reportedPostId(report.getReportedPost() != null ? report.getReportedPost().getId() : null)
                // reportedUserId artık null gelmeyecek
                .reportedUserId(report.getReportedUser() != null ? report.getReportedUser().getId() : null)
                .reportedUsername(report.getReportedUser() != null ? report.getReportedUser().getUsername() : null)
                .reason(report.getReason())
                .description(report.getDescription())
                .status(report.getStatus())
                .createdAt(report.getCreatedAt())
                .build();
    }
}