package com.proje.sosyal_ag.controller;

import java.security.Principal;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.proje.sosyal_ag.dto.response.PostResponse;
import com.proje.sosyal_ag.service.PostLikeService;
import com.proje.sosyal_ag.service.PostService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/posts")
@RequiredArgsConstructor
public class PostController {

    private final PostService postService;
    private final PostLikeService postLikeService;

    @PostMapping(consumes = { "multipart/form-data" })
    public ResponseEntity<PostResponse> createPost(
            @RequestParam("content") String content,
            @RequestParam(value = "communityId", required = false) Long communityId,
            @RequestParam(value = "image", required = false) MultipartFile image,
            Principal principal) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(postService.createPost(content, communityId, image, principal.getName()));
    }

    @PostMapping("/{postId}/like")
    public ResponseEntity<String> toggleLike(@PathVariable Long postId, Principal principal) {
        return ResponseEntity.ok(postLikeService.toggleLike(postId, principal.getName()));
    }

    @PostMapping("/{postId}/save")
    public ResponseEntity<String> toggleSavePost(@PathVariable Long postId, Principal principal) {
        return ResponseEntity.ok(postService.toggleSavePost(postId, principal.getName()));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<PostResponse>> getUserPosts(@PathVariable Long userId, Authentication authentication) {
        String username = getUsernameFromAuth(authentication);
        return ResponseEntity.ok(postService.getUserPostsList(userId, username));
    }

    @GetMapping("/saved")
    public ResponseEntity<List<PostResponse>> getSavedPosts(Principal principal) {
        return ResponseEntity.ok(postService.getSavedPosts(principal.getName()));
    }

    @GetMapping("/community/{communityId}")
    public ResponseEntity<List<PostResponse>> getPostsByCommunity(@PathVariable Long communityId,
            Authentication authentication) {
        String username = getUsernameFromAuth(authentication);
        return ResponseEntity.ok(postService.getPostsByCommunity(communityId, username));
    }

    @GetMapping
    public ResponseEntity<List<PostResponse>> getAllPosts(Authentication authentication) {
        String username = getUsernameFromAuth(authentication);
        return ResponseEntity.ok(postService.getAllPosts(username));
    }

    @GetMapping("/{id}")
    public ResponseEntity<PostResponse> getPostById(@PathVariable Long id, Authentication authentication) {
        String username = getUsernameFromAuth(authentication);
        return ResponseEntity.ok(postService.getPostById(id, username));
    }

    @GetMapping("/user/{username}/posts")
    public ResponseEntity<List<PostResponse>> getUserPosts(@PathVariable String username,
            Authentication authentication) {
        String currentUsername = getUsernameFromAuth(authentication);
        return ResponseEntity.ok(postService.getPostsByUsername(username, currentUsername));
    }

    @DeleteMapping("/{id:[0-9]+}")
    public ResponseEntity<String> deletePost(@PathVariable Long id, Principal principal) {
        postService.deletePost(id, principal.getName());
        return ResponseEntity.ok("Gönderi başarıyla silindi! 🗑️");
    }

    // GET: /api/posts/user/{targetUsername}/media
    @GetMapping("/user/{targetUsername}/media")
    public ResponseEntity<List<PostResponse>> getUserMedia(
            @PathVariable String targetUsername,
            @RequestParam(required = false) String currentUsername) {
        return ResponseEntity.ok(postService.getUserMediaPosts(targetUsername, currentUsername));
    }

    // GET: /api/posts/user/{targetUsername}/likes
    @GetMapping("/user/{targetUsername}/likes")
    public ResponseEntity<List<PostResponse>> getUserLikes(
            @PathVariable String targetUsername,
            @RequestParam(required = false) String currentUsername) {
        return ResponseEntity.ok(postService.getUserLikedPosts(targetUsername, currentUsername));
    }

    private String getUsernameFromAuth(Authentication authentication) {
        return (authentication != null && authentication.isAuthenticated()
                && !authentication.getName().equals("anonymousUser"))
                        ? authentication.getName()
                        : null;
    }
}