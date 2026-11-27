package com.proje.sosyal_ag.repository;

import com.proje.sosyal_ag.model.User;
import com.proje.sosyal_ag.model.Community;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface CommunityRepository extends JpaRepository<Community, Long> {
    boolean existsByName(String name);

    List<Community> findByOwner(User owner);

    Optional<Community> findBySlug(String slug);

    // 🚀 Kritik: Sahip ID'sini direkt çekmek için (Lazy Loading hatasını çözer)
    @Query("SELECT c.owner.id FROM Community c WHERE c.id = :communityId")
    Long findOwnerIdById(@Param("communityId") Long communityId);
}