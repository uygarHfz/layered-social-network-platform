package com.proje.sosyal_ag.service;

import java.util.List;
import org.springframework.web.multipart.MultipartFile;
import com.proje.sosyal_ag.dto.request.ProfileUpdateRequest;
import com.proje.sosyal_ag.dto.request.SignInRequest;
import com.proje.sosyal_ag.dto.request.SignUpRequest;
import com.proje.sosyal_ag.dto.response.AuthResponse;
import com.proje.sosyal_ag.dto.response.UserResponse;

public interface UserService {
    UserResponse getUserDetails(String username);

    AuthResponse registerUser(SignUpRequest request);

    AuthResponse loginUser(SignInRequest request);

    UserResponse updateUserProfile(String username, ProfileUpdateRequest request);

    void unbanUser(Long userId);

    void banUser(Long userId);

    List<UserResponse> getBannedUsers();

    String uploadProfilePicture(String username, MultipartFile file);
}