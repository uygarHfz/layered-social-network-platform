package com.proje.sosyal_ag.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.proje.sosyal_ag.model.Comment;
import com.proje.sosyal_ag.model.Post;
import com.proje.sosyal_ag.model.User;

@Repository
public interface CommentRepository extends JpaRepository<Comment, Long> {
    List<Comment> findByPostId(Long postId);

    void deleteAllByPost(Post post);

    void deleteByUser(User user); // 🚀 Adamın yazdığı yorumlar

    void deleteByPostIn(List<Post> posts); // 🚀 Adamın postlarına gelen yorumlar
}