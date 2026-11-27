package com.proje.sosyal_ag.service.implementation;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.proje.sosyal_ag.model.Post;
import com.proje.sosyal_ag.model.PostLike;
import com.proje.sosyal_ag.model.User;
import com.proje.sosyal_ag.repository.PostLikeRepository;
import com.proje.sosyal_ag.repository.PostRepository;
import com.proje.sosyal_ag.repository.UserRepository;
import com.proje.sosyal_ag.service.PostLikeService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PostLikeServiceImpl implements PostLikeService {

    private final PostLikeRepository postLikeRepository;
    private final PostRepository postRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public String toggleLike(Long postId, String username) {

        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Gönderi bulunamadı!"));
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı!"));

        List<PostLike> likes = postLikeRepository.findByPostAndUser(post, user);

        if (!likes.isEmpty()) {
            postLikeRepository.deleteAll(likes);
            return "Beğeni geri alındı (Unliked)";
        } else {
            PostLike newLike = new PostLike();
            newLike.setPost(post);
            newLike.setUser(user);
            postLikeRepository.save(newLike);
            return "Gönderi beğenildi (Liked)";
        }
    }
}