package com.proje.sosyal_ag.service;

import java.util.List;

import com.proje.sosyal_ag.dto.request.CommunityCreateRequest;
import com.proje.sosyal_ag.dto.response.CommunityResponse;

public interface CommunityService {
    // Topluluk oluşturma kuralımız
    CommunityResponse createCommunity(CommunityCreateRequest request, String username);

    List<CommunityResponse> getAllCommunities();

    List<CommunityResponse> getJoinedCommunities(String username);

    // YENİ: Sistemdeki tüm banlı kullanıcıları getirir
    List<com.proje.sosyal_ag.dto.response.UserResponse> getAllBannedUsers();

    // Banlanan kullanıcının mekanlarını başına yıkacak metot
    void deleteCommunitiesOfOwner(com.proje.sosyal_ag.model.User owner);

    // YENİ: Topluluğa Katılma / Ayrılma kuralımız
    String toggleJoinCommunity(Long communityId, String username);

    CommunityResponse getCommunityBySlug(String slug);

    void kickUser(Long communityId, Long userId, String currentUsername);

    // YENİ: Bir üyeye ADMIN yetkisi verme kuralı
    String promoteToAdmin(Long communityId, String targetUsername, String requesterUsername);

    // YENİ: Bir yöneticinin yetkisini geri alma (Rütbe sökme) kuralı
    String demoteFromAdmin(Long communityId, String targetUsername, String requesterUsername);

    // YENİ: Topluluktan kullanıcı banlama
    String banUserFromCommunity(Long communityId, Long targetUserId, String requesterUsername);

    // YENİ: Bir topluluğun üyelerini listeleyen kural
    List<com.proje.sosyal_ag.dto.response.UserResponse> getCommunityMembersList(Long communityId);

    boolean isUserBanned(Long communityId, String username);

    List<com.proje.sosyal_ag.dto.response.UserResponse> getBannedUsersOfCommunity(Long communityId);

    String unbanUser(Long communityId, String targetUsername, String adminUsername);
}
