package com.proje.sosyal_ag.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.proje.sosyal_ag.model.Post;
import com.proje.sosyal_ag.model.SavedPost;
import com.proje.sosyal_ag.model.User;

@Repository
public interface SavedPostRepository extends JpaRepository<SavedPost, Long> {
    List<SavedPost> findByPostAndUser(Post post, User user);

    List<SavedPost> findByUserOrderByCreatedAtDesc(User user);

    void deleteAllByPost(Post post);

    void deleteByUser(User user);

    void deleteByPostIn(List<Post> posts);
}
