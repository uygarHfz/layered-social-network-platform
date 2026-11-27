package com.proje.sosyal_ag.service.implementation;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.proje.sosyal_ag.dto.response.CommentResponse;
import com.proje.sosyal_ag.dto.response.PostResponse;
import com.proje.sosyal_ag.model.Community;
import com.proje.sosyal_ag.model.Post;
import com.proje.sosyal_ag.model.PostLike;
import com.proje.sosyal_ag.model.SavedPost;
import com.proje.sosyal_ag.model.User;
import com.proje.sosyal_ag.repository.CommunityRepository;
import com.proje.sosyal_ag.repository.PostLikeRepository;
import com.proje.sosyal_ag.repository.PostRepository;
import com.proje.sosyal_ag.repository.SavedPostRepository;
import com.proje.sosyal_ag.repository.UserRepository;
import com.proje.sosyal_ag.service.CommentService;
import com.proje.sosyal_ag.service.FileService;
import com.proje.sosyal_ag.service.PostService;
import com.proje.sosyal_ag.service.CommunityService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class PostServiceImpl implements PostService {

    private final PostRepository postRepository;
    private final UserRepository userRepository;
    private final PostLikeRepository postLikeRepository;
    private final SavedPostRepository savedPostRepository;
    private final CommunityRepository communityRepository;
    private final CommentService commentService;
    private final FileService fileService;
    private final CommunityService communityService; // 🚀 Ban kontrolü için eklendi

    @Override
    @Transactional
    public PostResponse createPost(String content, Long communityId, MultipartFile image, String username) {
        try {
            User user = userRepository.findByUsername(username)
                    .orElseThrow(() -> new RuntimeException("Hata: Kullanıcı bulunamadı!"));

            if (communityId != null) {
                if (communityService.isUserBanned(communityId, username)) {
                    throw new RuntimeException("Bu topluluktan banlandığınız için paylaşım yapamazsınız! 🚫");
                }
            }

            Post post = new Post();
            post.setContent(content);
            post.setUser(user);
            post.setCreatedAt(LocalDateTime.now());

            if (image != null && !image.isEmpty()) {
                String fileName = fileService.saveFile(image);
                post.setMediaUrl(fileName);
            }

            if (communityId != null) {
                Community community = communityRepository.findById(communityId)
                        .orElseThrow(() -> new RuntimeException("Hata: Topluluk bulunamadı!"));
                post.setCommunity(community);
            }

            Post savedPost = postRepository.save(post);
            log.info("Yeni gönderi başarıyla oluşturuldu. ID: {}", savedPost.getId());
            return mapToResponse(savedPost, username);

        } catch (Exception e) {
            log.error("Gönderi oluşturma hatası: {}", e.getMessage());
            throw new RuntimeException(e.getMessage());
        }
    }

    @Override
    public List<PostResponse> getAllPosts(String username) {
        return postRepository.findAllByOrderByCreatedAtDesc().stream()
                .filter(post -> {
                    if (post.getCommunity() != null && username != null) {
                        return !communityService.isUserBanned(post.getCommunity().getId(), username);
                    }
                    return true;
                })
                .map(post -> mapToResponse(post, username))
                .collect(Collectors.toList());
    }

    @Override
    public PostResponse getPostById(Long id, String username) {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Hata: Post bulunamadı! ID: " + id));

        if (post.getCommunity() != null && username != null) {
            if (communityService.isUserBanned(post.getCommunity().getId(), username)) {
                throw new RuntimeException("Bu topluluktan banlandığınız için bu içeriğe erişemezsiniz! 🚫");
            }
        }

        PostResponse response = mapToResponse(post, username);
        List<CommentResponse> commentList = commentService.getPostComments(id);
        response.setComments(commentList);
        response.setCommentCount(commentList.size());
        return response;
    }

    @Override
    @Transactional
    public String toggleLike(Long postId, String username) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Hata: Gönderi bulunamadı!"));

        if (post.getCommunity() != null && communityService.isUserBanned(post.getCommunity().getId(), username)) {
            throw new RuntimeException("Banlandığınız topluluktaki gönderileri beğenemezsiniz!");
        }

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Hata: Kullanıcı bulunamadı!"));

        List<PostLike> existingLikes = postLikeRepository.findByPostAndUser(post, user);

        if (!existingLikes.isEmpty()) {
            postLikeRepository.deleteAll(existingLikes);
            return "Beğeni geri alındı! 💔";
        } else {
            PostLike newLike = new PostLike();
            newLike.setPost(post);
            newLike.setUser(user);
            newLike.setCreatedAt(LocalDateTime.now());
            postLikeRepository.save(newLike);
            return "Gönderi beğenildi! ❤️";
        }
    }

    @Override
    @Transactional
    public String toggleSavePost(Long postId, String username) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Hata: Gönderi bulunamadı!"));

        if (post.getCommunity() != null && communityService.isUserBanned(post.getCommunity().getId(), username)) {
            throw new RuntimeException("Banlandığınız topluluktaki gönderileri kaydedemezsiniz!");
        }

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Hata: Kullanıcı bulunamadı!"));

        List<SavedPost> existingSavedPosts = savedPostRepository.findByPostAndUser(post, user);

        if (!existingSavedPosts.isEmpty()) {
            savedPostRepository.deleteAll(existingSavedPosts);
            return "Gönderi kaydedilenlerden çıkarıldı! ❌";
        } else {
            SavedPost savedPost = new SavedPost();
            savedPost.setPost(post);
            savedPost.setUser(user);
            savedPost.setCreatedAt(LocalDateTime.now());
            savedPostRepository.save(savedPost);
            return "Gönderi başarıyla kaydedildi! ✅";
        }
    }

    @Override
    public List<PostResponse> getSavedPosts(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Hata: Kullanıcı bulunamadı!"));
        return savedPostRepository.findByUserOrderByCreatedAtDesc(user).stream()
                .map(savedPost -> mapToResponse(savedPost.getPost(), username))
                .collect(Collectors.toList());
    }

    @Override
    public List<PostResponse> getPostsByCommunity(Long communityId, String username) {
        if (username != null && communityService.isUserBanned(communityId, username)) {
            throw new RuntimeException("Bu topluluktan banlandığınız için gönderileri göremezsiniz! 🚫");
        }
        return postRepository.findByCommunityIdOrderByCreatedAtDesc(communityId).stream()
                .map(post -> mapToResponse(post, username))
                .collect(Collectors.toList());
    }

    @Override
    public List<PostResponse> getUserPostsList(Long userId, String username) {
        return postRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .filter(post -> {
                    if (post.getCommunity() != null && username != null) {
                        return !communityService.isUserBanned(post.getCommunity().getId(), username);
                    }
                    return true;
                })
                .map(post -> mapToResponse(post, username))
                .collect(Collectors.toList());
    }

    @Override
    public List<PostResponse> getPostsByUsername(String targetUsername, String currentUsername) {
        User user = userRepository.findByUsername(targetUsername)
                .orElseThrow(() -> new RuntimeException("Hata: Kullanıcı bulunamadı: " + targetUsername));

        return postRepository.findByUserIdOrderByCreatedAtDesc(user.getId()).stream()
                .filter(post -> {
                    if (post.getCommunity() != null && currentUsername != null) {
                        return !communityService.isUserBanned(post.getCommunity().getId(), currentUsername);
                    }
                    return true;
                })
                .map(post -> mapToResponse(post, currentUsername))
                .collect(Collectors.toList());
    }

    @Override
    public List<PostResponse> getUserMediaPosts(String targetUsername, String currentUsername) {
        return postRepository.findByUser_UsernameAndMediaUrlIsNotNullOrderByCreatedAtDesc(targetUsername)
                .stream()
                .filter(post -> {
                    if (post.getCommunity() != null && currentUsername != null) {
                        return !communityService.isUserBanned(post.getCommunity().getId(), currentUsername);
                    }
                    return true;
                })
                .map(post -> mapToResponse(post, currentUsername))
                .collect(Collectors.toList());
    }

    @Override
    public List<PostResponse> getUserLikedPosts(String targetUsername, String currentUsername) {
        return postRepository.findPostsLikedByUsername(targetUsername)
                .stream()
                .filter(post -> {
                    if (post.getCommunity() != null && currentUsername != null) {
                        return !communityService.isUserBanned(post.getCommunity().getId(), currentUsername);
                    }
                    return true;
                })
                .map(post -> mapToResponse(post, currentUsername))
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void deletePost(Long postId, String username) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Hata: Gönderi bulunamadı!"));
        if (!post.getUser().getUsername().equals(username)) {
            throw new RuntimeException("Hata: Sadece kendi paylaştığınız gönderileri silebilirsiniz!");
        }
        postRepository.delete(post);
    }

    private PostResponse mapToResponse(Post post, String username) {
        boolean isLiked = false;
        boolean isSaved = false;

        int likeCount = postLikeRepository.countByPostId(post.getId());
        int commentCount = commentService.getPostComments(post.getId()).size();

        if (username != null && !username.equals("anonymousUser")) {
            User currentUser = userRepository.findByUsername(username).orElse(null);
            if (currentUser != null) {
                isLiked = !postLikeRepository.findByPostAndUser(post, currentUser).isEmpty();
                isSaved = !savedPostRepository.findByPostAndUser(post, currentUser).isEmpty();
            }
        }

        return PostResponse.builder()
                .id(post.getId())
                .userId(post.getUser().getId())
                .fullName(post.getUser().getFullName())
                .username(post.getUser().getUsername())
                .profilePicture(post.getUser().getProfilePicture())
                .content(post.getContent())
                .mediaUrl(post.getMediaUrl())
                .communityOwnerId(post.getCommunity() != null && post.getCommunity().getOwner() != null
                        ? post.getCommunity().getOwner().getId()
                        : null)
                .createdAt(post.getCreatedAt())
                .communityId(post.getCommunity() != null ? post.getCommunity().getId() : null)
                .communityName(post.getCommunity() != null ? post.getCommunity().getName() : null)
                .likeCount(likeCount)
                .commentCount(commentCount)
                .isLiked(isLiked)
                .isSaved(isSaved)
                .build();
    }
}