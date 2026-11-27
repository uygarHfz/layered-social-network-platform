package com.proje.sosyal_ag.service.implementation;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.proje.sosyal_ag.dto.request.ProfileUpdateRequest;
import com.proje.sosyal_ag.dto.request.SignInRequest;
import com.proje.sosyal_ag.dto.request.SignUpRequest;
import com.proje.sosyal_ag.dto.response.AuthResponse;
import com.proje.sosyal_ag.dto.response.UserResponse;
import com.proje.sosyal_ag.model.Post;
import com.proje.sosyal_ag.model.User;
import com.proje.sosyal_ag.repository.CommentRepository;
import com.proje.sosyal_ag.repository.CommunityMemberRepository;
import com.proje.sosyal_ag.repository.PostLikeRepository;
import com.proje.sosyal_ag.repository.PostRepository;
import com.proje.sosyal_ag.repository.UserRepository;
import com.proje.sosyal_ag.security.JwtService;
import com.proje.sosyal_ag.service.CommunityService;
import com.proje.sosyal_ag.service.FileService;
import com.proje.sosyal_ag.service.UserService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final FileService fileService;
    private final CommunityService communityService;

    private final PostRepository postRepository;
    private final PostLikeRepository postLikeRepository;
    private final CommentRepository commentRepository;
    private final CommunityMemberRepository communityMemberRepository;
    private final com.proje.sosyal_ag.repository.ReportRepository reportRepository;

    @Override
    public AuthResponse registerUser(SignUpRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Hata: Bu kullanıcı adı zaten alınmış!");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Hata: Bu e-posta adresi zaten kullanımda!");
        }

        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .fullName(request.getFullName())
                .role("USER")
                .status("ACTIVE")
                .build();

        userRepository.save(user);
        String token = jwtService.generateToken(user.getUsername());

        return AuthResponse.builder()
                .token(token)
                .user(mapToUserResponse(user))
                .message("Kayıt başarıyla tamamlandı!")
                .build();
    }

    @Override
    public AuthResponse loginUser(SignInRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Hata: Kayıtlı kullanıcı bulunamadı!"));

        if ("BANNED".equals(user.getStatus()) || "BANNED".equals(user.getRole())) {
        throw new RuntimeException("Topluluk kurallarını ihlal ettiğiniz için banlandınız!");
}

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new RuntimeException("Hata: Şifre yanlış!");
        }

        String generatedToken = jwtService.generateToken(user.getUsername());

        return AuthResponse.builder()
                .token(generatedToken)
                .message("Giriş işlemi başarıyla gerçekleşti!")
                .user(mapToUserResponse(user))
                .build();
    }

    @Override
    @Transactional
    public String uploadProfilePicture(String username, MultipartFile file) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı!"));

        if (file == null || file.isEmpty()) {
            throw new RuntimeException("Lütfen geçerli bir dosya seçin!");
        }

        try {
            String fileName = fileService.saveFile(file);
            user.setProfilePicture(fileName);
            userRepository.save(user);
            log.info("Kullanıcı {} profil resmi güncellendi: {}", username, fileName);
            return fileName;
        } catch (Exception e) {
            throw new RuntimeException("Fotoğraf yüklenirken hata: " + e.getMessage());
        }
    }

    @Override
    @Transactional
    public UserResponse updateUserProfile(String username, ProfileUpdateRequest request) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı!"));

        if (request.getFullName() != null)
            user.setFullName(request.getFullName());
        if (request.getBio() != null)
            user.setBio(request.getBio());

        User updatedUser = userRepository.save(user);
        return mapToUserResponse(updatedUser);
    }

    @Override
    public UserResponse getUserDetails(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Kullanıcı Bulunamadı"));
        return mapToUserResponse(user);
    }

    @Override
public List<UserResponse> getBannedUsers() {
    // Sadece status değil, role'ü de BANNED olanları getir ki kaçmasınlar
    return userRepository.findAll().stream()
            .filter(user -> "BANNED".equals(user.getStatus()) || "BANNED".equals(user.getRole()))
            .map(this::mapToUserResponse)
            .collect(Collectors.toList());
}

    @Override
    @Transactional 
    public void banUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Hata: Kullanıcı bulunamadı"));

        log.warn("İşlem Başladı: {} kullanıcısı ve ona bağlı tüm engeller temizleniyor...", user.getUsername());

        List<Post> userPosts = postRepository.findByUser(user);
        if (!userPosts.isEmpty()) {
            // Bu kullanıcının postlarına açılmış tüm raporları bul ve post bağını kopar
            var relatedReports = reportRepository.findByReportedPostIn(userPosts);
            for (var r : relatedReports) {
                r.setReportedPost(null); // Post silineceği için referansı temizle
                r.setStatus("RESOLVED"); // Şikayeti kapat
                reportRepository.save(r);
            }
        }

        // Kullanıcıya doğrudan açılmış profil raporlarını da kapat
        var directReports = reportRepository.findByReportedUser(user);
        for (var r : directReports) {
            r.setStatus("RESOLVED");
            reportRepository.save(r);
        }

        // 1. Kullanıcının kendi yaptığı aksiyonları temizle
        postLikeRepository.deleteByUser(user);
        commentRepository.deleteByUser(user);
        communityMemberRepository.deleteByUser(user);

        // 2. Kullanıcının paylaştığı postları uçur (Artık raporlar engel değil!)
        if (!userPosts.isEmpty()) {
            postLikeRepository.deleteByPostIn(userPosts);
            commentRepository.deleteByPostIn(userPosts);
            postRepository.deleteAll(userPosts);
        }

        // 3. Toplulukları temizle
        communityService.deleteCommunitiesOfOwner(user);

        // 4. Kullanıcıyı banla
        user.setRole("BANNED");
        user.setStatus("BANNED");
        userRepository.save(user);

        log.info("İşlem Tamamlandı: {} başarıyla infaz edildi.", user.getUsername());
    }
    @Override
    @Transactional
    public void unbanUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı"));
        user.setStatus("ACTIVE");
        user.setRole("USER");
        userRepository.save(user);
    }

    private UserResponse mapToUserResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .username(user.getUsername())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole())
                .status(user.getStatus())
                .bio(user.getBio())
                .profilePicture(user.getProfilePicture())
                .createdAt(user.getCreatedAt())
                .build();
    }
}