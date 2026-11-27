package com.proje.sosyal_ag.service;

import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import com.proje.sosyal_ag.dto.response.PostResponse;

public interface PostService {
    PostResponse createPost(String content, Long communityId, MultipartFile image, String username);

    List<PostResponse> getAllPosts(String username);

    PostResponse getPostById(Long id, String username);

    void deletePost(Long postId, String username);

    String toggleLike(Long postId, String username);

    String toggleSavePost(Long postId, String username);

    List<PostResponse> getSavedPosts(String username);

    List<PostResponse> getUserPostsList(Long userId, String username);

    List<PostResponse> getPostsByUsername(String targetUsername, String currentUsername);

    List<PostResponse> getPostsByCommunity(Long communityId, String username);

    List<PostResponse> getUserMediaPosts(String targetUsername, String currentUsername);
    
    List<PostResponse> getUserLikedPosts(String targetUsername, String currentUsername);
}