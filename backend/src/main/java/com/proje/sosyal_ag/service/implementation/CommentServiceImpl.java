package com.proje.sosyal_ag.service.implementation;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.proje.sosyal_ag.dto.request.CommentCreateRequest;
import com.proje.sosyal_ag.dto.response.CommentResponse;
import com.proje.sosyal_ag.model.Comment;
import com.proje.sosyal_ag.model.Post;
import com.proje.sosyal_ag.model.User;
import com.proje.sosyal_ag.repository.CommentRepository;
import com.proje.sosyal_ag.repository.PostRepository;
import com.proje.sosyal_ag.repository.UserRepository;
import com.proje.sosyal_ag.service.CommentService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CommentServiceImpl implements CommentService {

        private final CommentRepository commentRepository;
        private final PostRepository postRepository;
        private final UserRepository userRepository;

        @Override
        public CommentResponse createComment(Long postId, CommentCreateRequest request, String username) {
                Post post = postRepository.findById(postId)
                                .orElseThrow(() -> new RuntimeException("Gönderi bulunamadı!"));

                User user = userRepository.findByUsername(username)
                                .orElseThrow(() -> new RuntimeException("Kullanıcı bulunamadı!"));

                Comment comment = new Comment();
                comment.setContent(request.getContent());
                comment.setPost(post);
                comment.setUser(user);
                comment.setCreatedAt(LocalDateTime.now());

                Comment savedComment = commentRepository.save(comment);

                return CommentResponse.builder()
                                .id(savedComment.getId())
                                .content(savedComment.getContent())
                                .username(savedComment.getUser().getUsername())
                                .fullName(savedComment.getUser().getFullName()) // YENİ EKLENDİ
                                .profilePicture(savedComment.getUser().getProfilePicture()) // YENİ EKLENDİ
                                .postId(savedComment.getPost().getId())
                                .createdAt(savedComment.getCreatedAt())
                                .build();
        }

        @Override
        public List<CommentResponse> getPostComments(Long postId) {
                List<Comment> comments = commentRepository.findByPostId(postId);

                return comments.stream()
                                .map(comment -> CommentResponse.builder()
                                                .id(comment.getId())
                                                .content(comment.getContent())
                                                .username(comment.getUser().getUsername())
                                                .fullName(comment.getUser().getFullName())
                                                .profilePicture(comment.getUser().getProfilePicture()) // YENİ EKLENDİ
                                                .postId(comment.getPost().getId())
                                                .createdAt(comment.getCreatedAt())
                                                .build())
                                .collect(Collectors.toList());
        }

        @Override
        public void deleteComment(Long commentId, String username) {
                Comment comment = commentRepository.findById(commentId)
                                .orElseThrow(() -> new RuntimeException("Yorum bulunamadı!"));

                if (!comment.getUser().getUsername().equals(username)) {
                        throw new RuntimeException("Hata: Sadece kendi yorumlarınızı silebilirsiniz!");
                }
                commentRepository.delete(comment);
        }
}