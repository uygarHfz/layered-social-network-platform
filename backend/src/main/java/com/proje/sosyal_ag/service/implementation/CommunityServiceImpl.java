package com.proje.sosyal_ag.service.implementation;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.proje.sosyal_ag.dto.request.CommunityCreateRequest;
import com.proje.sosyal_ag.dto.response.CommunityResponse;
import com.proje.sosyal_ag.dto.response.UserResponse;
import com.proje.sosyal_ag.exception.ResourceNotFoundException;
import com.proje.sosyal_ag.model.Community;
import com.proje.sosyal_ag.model.CommunityMember;
import com.proje.sosyal_ag.model.User;
import com.proje.sosyal_ag.repository.CommunityMemberRepository;
import com.proje.sosyal_ag.repository.CommunityRepository;
import com.proje.sosyal_ag.repository.UserRepository;
import com.proje.sosyal_ag.service.CommunityService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CommunityServiceImpl implements CommunityService {

    private final CommunityRepository communityRepository;
    private final CommunityMemberRepository communityMemberRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public CommunityResponse createCommunity(CommunityCreateRequest request, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı!"));

        if (communityRepository.existsByName(request.getName())) {
            throw new RuntimeException("Hata: Bu isimde bir topluluk zaten mevcut!");
        }

        Community community = new Community();
        community.setName(request.getName());
        community.setSlug(request.getSlug());
        community.setDescription(request.getDescription());
        community.setCategory(request.getCategory());
        community.setOwner(user);
        community.setMemberCount(1);

        Community savedCommunity = communityRepository.save(community);

        CommunityMember member = new CommunityMember();
        member.setCommunity(savedCommunity);
        member.setUser(user);
        member.setRole("ADMIN");
        member.setJoinedAt(LocalDateTime.now());
        communityMemberRepository.save(member);

        return convertToResponse(savedCommunity);
    }

    @Override
    public CommunityResponse getCommunityBySlug(String slug) {
        Community community = communityRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Topluluk bulunamadı"));
        return convertToResponse(community);
    }

    @Override
    @Transactional
    public void deleteCommunitiesOfOwner(User owner) {
        List<Community> communities = communityRepository.findByOwner(owner);

        for (Community community : communities) {
            User newOwner = communityMemberRepository.findByCommunityId(community.getId()).stream()
                    .map(CommunityMember::getUser)
                    .filter(u -> !u.getId().equals(owner.getId()))
                    .findFirst()
                    .orElse(null);

            if (newOwner != null) {
                community.setOwner(newOwner);
                communityRepository.save(community);

                communityMemberRepository.findByCommunityAndUser(community, newOwner)
                        .ifPresent(member -> {
                            member.setRole("ADMIN");
                            communityMemberRepository.save(member);
                        });

                communityMemberRepository.findByCommunityAndUser(community, owner)
                        .ifPresent(communityMemberRepository::delete);
            } else {
                communityMemberRepository.deleteByCommunity(community);
                communityRepository.delete(community);
            }
        }
    }

    @Override
    @Transactional
    public String toggleJoinCommunity(Long communityId, String username) {
        Community community = communityRepository.findById(communityId)
                .orElseThrow(() -> new RuntimeException("Topluluk bulunamadı!"));
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı!"));

        Optional<CommunityMember> existingRecord = communityMemberRepository.findByCommunityAndUser(community, user);

        if (existingRecord.isPresent()) {
            CommunityMember member = existingRecord.get();

            if ("BANNED".equalsIgnoreCase(member.getRole())) {
                throw new RuntimeException("Bu topluluktan banlandığınız için tekrar katılamazsınız! 🚫");
            }

            communityMemberRepository.delete(member);
            community.setMemberCount(Math.max(0, community.getMemberCount() - 1));
            communityRepository.save(community);
            return "Topluluktan ayrıldınız! 👋";
        }

        CommunityMember newMember = new CommunityMember();
        newMember.setCommunity(community);
        newMember.setUser(user);
        newMember.setRole("MEMBER");
        newMember.setJoinedAt(LocalDateTime.now());
        communityMemberRepository.save(newMember);

        community.setMemberCount(community.getMemberCount() + 1);
        communityRepository.save(community);

        return "Topluluğa katıldınız! 🎉";
    }

    @Override
    @Transactional
    public String promoteToAdmin(Long communityId, String targetUsername, String requesterUsername) {
        checkAdminPrivilege(communityId, requesterUsername);
        CommunityMember target = findMember(communityId, targetUsername);
        target.setRole("ADMIN");
        communityMemberRepository.save(target);
        return targetUsername + " ADMIN yapıldı! 👑";
    }

    @Override
    @Transactional
    public String demoteFromAdmin(Long communityId, String targetUsername, String requesterUsername) {
        checkAdminPrivilege(communityId, requesterUsername);
        CommunityMember target = findMember(communityId, targetUsername);
        if (target.getCommunity().getOwner().getUsername().equals(targetUsername)) {
            throw new RuntimeException("Kurucunun yetkisi alınamaz!");
        }
        target.setRole("MEMBER");
        communityMemberRepository.save(target);
        return targetUsername + " yetkisi alındı! 📉";
    }

    @Override
    @Transactional
    public String banUserFromCommunity(Long communityId, Long targetUserId, String requesterUsername) {
        checkAdminPrivilege(communityId, requesterUsername);

        CommunityMember target = communityMemberRepository.findByCommunityIdAndUserId(communityId, targetUserId)
                .orElseThrow(() -> new RuntimeException("Kullanıcı bu topluluğun üyesi değil!"));

        if ("ADMIN".equalsIgnoreCase(target.getRole())) {
            throw new RuntimeException("Yöneticiler banlanamaz! Önce yetkisini almalısın.");
        }

        Long ownerId = communityRepository.findOwnerIdById(communityId);
        if (ownerId != null && ownerId.equals(targetUserId)) {
            throw new RuntimeException("Topluluk kurucusunu banlayamazsın!");
        }

        target.setRole("BANNED");
        communityMemberRepository.save(target);

        Community community = target.getCommunity();
        community.setMemberCount(Math.max(0, community.getMemberCount() - 1));
        communityRepository.save(community);

        return "Kullanıcı başarıyla banlandı! 🔨";
    }

    @Override
    @Transactional
    public void kickUser(Long communityId, Long targetUserId, String currentUsername) {
        Community community = communityRepository.findById(communityId)
                .orElseThrow(() -> new RuntimeException("Topluluk bulunamadı!"));
        User targetUser = userRepository.findById(targetUserId)
                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı!"));

        checkAdminPrivilege(communityId, currentUsername);

        CommunityMember member = communityMemberRepository.findByCommunityAndUser(community, targetUser)
                .orElseThrow(() -> new RuntimeException("Kullanıcı üye değil!"));

        communityMemberRepository.delete(member);
        community.setMemberCount(Math.max(0, community.getMemberCount() - 1));
        communityRepository.save(community);
    }

    @Override
    public List<CommunityResponse> getAllCommunities() {
        return communityRepository.findAll().stream().map(this::convertToResponse).toList();
    }

    @Override
    public List<CommunityResponse> getJoinedCommunities(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı!"));
        return communityMemberRepository.findByUser(user).stream()
                .map(m -> convertToResponse(m.getCommunity())).toList();
    }

    @Override
    public List<UserResponse> getAllBannedUsers() {
        return communityMemberRepository.findByRole("BANNED").stream()
                .map(m -> mapUserToResponse(m.getUser()))
                .toList();
    }

    @Override
    public List<UserResponse> getCommunityMembersList(Long communityId) {
        return communityMemberRepository.findByCommunityId(communityId).stream()
<<<<<<< HEAD
                .filter(m -> !"BANNED".equalsIgnoreCase(m.getRole()))
                .map(m -> mapUserToResponse(m.getUser()))
=======
                .map(member -> UserResponse.builder()
                        .id(member.getUser().getId())
                        .username(member.getUser().getUsername())
                        .fullName(member.getUser().getFullName())
                        .email(member.getUser().getEmail())
                        .profilePicture(member.getUser().getProfilePicture())
                        .communityRole(member.getRole()) 
                        .build())
>>>>>>> 3eed0fc21b63fceb944045f7914cbda0e0233509
                .toList();
    }

    private CommunityResponse convertToResponse(Community community) {
        CommunityResponse response = mapToResponse(community);
<<<<<<< HEAD
        List<CommunityMember> members = communityMemberRepository.findByCommunityId(community.getId());

        response.setMembers(members.stream()
                .filter(m -> !"BANNED".equalsIgnoreCase(m.getRole()))
                .map(m -> mapUserToResponse(m.getUser()))
                .collect(Collectors.toList()));

=======
        if (community.getMembers() != null) {
            response.setMembers(community.getMembers().stream()
                    .filter(m -> !"BANNED".equals(m.getRole()))
                    .map(m -> UserResponse.builder()
                            .id(m.getUser().getId())
                            .username(m.getUser().getUsername())
                            .fullName(m.getUser().getFullName())
                            .profilePicture(m.getUser().getProfilePicture())
                            .communityRole(m.getRole()) // 🚀 KRALİYET TACI İÇİN ROLÜ EKLİYORUZ
                            .build())
                    .collect(Collectors.toList()));
        }
>>>>>>> 3eed0fc21b63fceb944045f7914cbda0e0233509
        return response;
    }

    private CommunityResponse mapToResponse(Community community) {
        return CommunityResponse.builder()
                .id(community.getId())
                .name(community.getName())
                .slug(community.getSlug())
                .description(community.getDescription())
                .category(community.getCategory())
                .memberCount(community.getMemberCount())
                .ownerUsername(community.getOwner().getUsername())
                .privacy(community.getPrivacy())
                .createdAt(community.getCreatedAt())
                .build();
    }

    private UserResponse mapUserToResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .username(user.getUsername())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .profilePicture(user.getProfilePicture())
                .build();
    }

    private void checkAdminPrivilege(Long communityId, String username) {
        CommunityMember member = communityMemberRepository.findByCommunityIdAndUserUsername(communityId, username)
                .orElseThrow(() -> new RuntimeException("Yetki hatası: Üye değilsiniz!"));

        long requesterId = member.getUser().getId();
        Long ownerId = communityRepository.findOwnerIdById(communityId);
        String role = member.getRole();

        boolean isOwner = (ownerId != null && requesterId == ownerId.longValue());
        boolean isAdmin = "ADMIN".equalsIgnoreCase(role);

        if (!isOwner && !isAdmin) {
            throw new RuntimeException("Yetki hatası: ADMIN veya Kurucu değilsiniz!");
        }
    }

    private CommunityMember findMember(Long communityId, String username) {
        return communityMemberRepository.findByCommunityIdAndUserUsername(communityId, username)
                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı!"));
    }

    @Override
    @Transactional(readOnly = true)
    public boolean isUserBanned(Long communityId, String username) {
        return communityMemberRepository.findByCommunityIdAndUserUsername(communityId, username)
                .map(member -> "BANNED".equalsIgnoreCase(member.getRole()))
                .orElse(false);
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserResponse> getBannedUsersOfCommunity(Long communityId) {
        return communityMemberRepository.findByCommunityId(communityId).stream()
                .filter(m -> "BANNED".equalsIgnoreCase(m.getRole()))
                .map(m -> mapUserToResponse(m.getUser()))
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public String unbanUser(Long communityId, String targetUsername, String adminUsername) {
        checkAdminPrivilege(communityId, adminUsername);
        CommunityMember member = communityMemberRepository.findByCommunityIdAndUserUsername(communityId, targetUsername)
                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı!"));

        if (!"BANNED".equalsIgnoreCase(member.getRole())) {
            return "Kullanıcı zaten banlı değil!";
        }

        communityMemberRepository.delete(member);
        return targetUsername + " yasağı kaldırıldı.";
    }
}