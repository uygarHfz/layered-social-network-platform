package com.proje.sosyal_ag.controller;

import java.security.Principal;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.proje.sosyal_ag.dto.response.UserResponse;
import com.proje.sosyal_ag.service.UserService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    public ResponseEntity<UserResponse> getMyProfile(Principal principal) {
        UserResponse userResponse = userService.getUserDetails(principal.getName());
        return ResponseEntity.ok(userResponse);
    }

    @GetMapping("/user/{username}")
    public ResponseEntity<UserResponse> getOtherUserProfile(@PathVariable String username) {
        UserResponse response = userService.getUserDetails(username);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/profile") // 🚀 Frontend'in aradığı ama bulamadığı yer tam burası!
    public ResponseEntity<UserResponse> updateProfile(
            @RequestBody com.proje.sosyal_ag.dto.request.ProfileUpdateRequest request,
            Principal principal) {

        UserResponse updatedUser = userService.updateUserProfile(principal.getName(), request);
        return ResponseEntity.ok(updatedUser);
    }

   // POST http://localhost:8080/api/users/{username}/upload-profile-picture
    @PostMapping("/{username}/upload-profile-picture")
    public ResponseEntity<String> uploadProfilePicture(
            @PathVariable String username,
            @RequestParam("file") org.springframework.web.multipart.MultipartFile file) {
        
        String fileName = userService.uploadProfilePicture(username, file);
        
        return ResponseEntity.ok("Profil fotoğrafı başarıyla yüklendi: " + fileName);
    }
}