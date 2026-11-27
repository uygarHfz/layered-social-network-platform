package com.proje.sosyal_ag.controller;

import java.security.Principal;
import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.proje.sosyal_ag.dto.request.SignUpRequest;
import com.proje.sosyal_ag.dto.response.AuthResponse;
import com.proje.sosyal_ag.model.User;
import com.proje.sosyal_ag.repository.UserRepository;
import com.proje.sosyal_ag.service.UserService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserService userService;
    private final UserRepository userRepository;

    @PostMapping("/signup")
    public ResponseEntity<com.proje.sosyal_ag.dto.response.AuthResponse> registerUser(
            @Valid @RequestBody SignUpRequest request) {

        AuthResponse result = userService.registerUser(request);

        return ResponseEntity.ok(result);
    }

    @PostMapping("/signin")
    public ResponseEntity<com.proje.sosyal_ag.dto.response.AuthResponse> loginUser(
            @jakarta.validation.Valid @RequestBody com.proje.sosyal_ag.dto.request.SignInRequest request) {

        com.proje.sosyal_ag.dto.response.AuthResponse response = userService.loginUser(request);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/me")
    public ResponseEntity<com.proje.sosyal_ag.dto.response.UserResponse> getMe(Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        com.proje.sosyal_ag.dto.response.UserResponse response = userService.getUserDetails(principal.getName());

        System.out.println("==================================================");
        System.out.println("🚨 RADAR: /api/auth/me CALISTI!");
        System.out.println("👤 KULLANICI: " + response.getUsername());
        System.out.println("📅 KATILIM TARIHI: " + response.getCreatedAt());
        System.out.println("==================================================");

        return ResponseEntity.ok(response);
    }

    @GetMapping("/user/{username}")
    public ResponseEntity<com.proje.sosyal_ag.dto.response.UserResponse> getOtherUserProfile(
            @PathVariable String username) {
        com.proje.sosyal_ag.dto.response.UserResponse response = userService.getUserDetails(username);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/update")
    public ResponseEntity<com.proje.sosyal_ag.dto.response.UserResponse> updateProfile(
            @RequestBody com.proje.sosyal_ag.dto.request.ProfileUpdateRequest request,
            Principal principal) {
        com.proje.sosyal_ag.dto.response.UserResponse response = userService.updateUserProfile(principal.getName(),
                request);
        return ResponseEntity.ok(response);
    }
}
