package com.proje.sosyal_ag.service;

import com.proje.sosyal_ag.dto.request.CommentCreateRequest;
import com.proje.sosyal_ag.dto.response.CommentResponse;

import java.util.List;

public interface CommentService {
    // Yorum yapma kuralı
    CommentResponse createComment(Long postId, CommentCreateRequest request, String username);

    // Bir gönderinin yorumlarını getirme kuralı
    List<CommentResponse> getPostComments(Long postId);

    // Yorum silme kuralı
    void deleteComment(Long commentId, String username);
}