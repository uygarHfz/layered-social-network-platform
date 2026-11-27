package com.proje.sosyal_ag.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.proje.sosyal_ag.model.Post;
import com.proje.sosyal_ag.model.PostLike;
import com.proje.sosyal_ag.model.User;

@Repository
public interface PostLikeRepository extends JpaRepository<PostLike, Long> {
    List<PostLike> findByPostAndUser(Post post, User user);

    int countByPostId(Long postId);

    void deleteAllByPost(Post post);

    void deleteByUser(User user); // 🚀 Adamın attığı tüm beğeniler

    void deleteByPostIn(List<Post> posts); // 🚀 Adamın postlarına gelen tüm beğeniler

    boolean existsByPostIdAndUserId(Long postId, Long userId);
}