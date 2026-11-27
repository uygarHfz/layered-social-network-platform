package com.proje.sosyal_ag.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.proje.sosyal_ag.model.Community;
import com.proje.sosyal_ag.model.Post;
import com.proje.sosyal_ag.model.User;

@Repository
public interface PostRepository extends JpaRepository<Post, Long> {
    List<Post> findAllByOrderByCreatedAtDesc();

    List<Post> findByCommunityIdOrderByCreatedAtDesc(Long communityId);

    List<Post> findByUserIdOrderByCreatedAtDesc(Long userId);

    List<Post> findByCommunityAndUser(Community community, User user);

    List<Post> findByUser(User user);

    void deleteByUser(User user); // 🚀 Kritik: Kullanıcı silinince postları da gider

    List<Post> findByUser_UsernameAndMediaUrlIsNotNullOrderByCreatedAtDesc(String username);

    @Query("SELECT pl.post FROM PostLike pl WHERE pl.user.username = :username ORDER BY pl.createdAt DESC")
    List<Post> findPostsLikedByUsername(@Param("username") String username);
}