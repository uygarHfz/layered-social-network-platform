package com.proje.sosyal_ag.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.proje.sosyal_ag.model.Community;
import com.proje.sosyal_ag.model.CommunityMember;
import com.proje.sosyal_ag.model.User;

@Repository
public interface CommunityMemberRepository extends JpaRepository<CommunityMember, Long> {
    Optional<CommunityMember> findByCommunityAndUser(Community community, User user);

    java.util.Optional<com.proje.sosyal_ag.model.CommunityMember> findByCommunityIdAndUserUsername(Long communityId,
            String username);

    Optional<CommunityMember> findByCommunityIdAndUserId(Long communityId, Long userId);

    List<CommunityMember> findByUser(User user);

    List<CommunityMember> findByRole(String role);

    // Bir topluluk silineceği zaman içindeki tüm üyelik kayıtlarını uçuran sorgu
    void deleteByCommunity(Community community);

    List<CommunityMember> findByCommunityId(Long communityId);

    void deleteByUser(User user);
}