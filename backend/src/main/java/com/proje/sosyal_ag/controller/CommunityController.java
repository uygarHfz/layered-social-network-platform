package com.proje.sosyal_ag.controller;

import java.security.Principal;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.proje.sosyal_ag.dto.request.CommunityCreateRequest;
import com.proje.sosyal_ag.dto.response.CommunityResponse;
import com.proje.sosyal_ag.dto.response.UserResponse;
import com.proje.sosyal_ag.service.CommunityService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/communities")
@RequiredArgsConstructor
public class CommunityController {

    private final CommunityService communityService;

    @PostMapping
    public ResponseEntity<CommunityResponse> createCommunity(
            @Valid @RequestBody CommunityCreateRequest request,
            Principal principal) {
        CommunityResponse response = communityService.createCommunity(request, principal.getName());
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<?> getAllCommunities() {
        return ResponseEntity.ok(communityService.getAllCommunities());
    }

    @GetMapping("/joined")
    public ResponseEntity<List<CommunityResponse>> getJoinedCommunities(Principal principal) {
        List<CommunityResponse> joinedCommunities = communityService.getJoinedCommunities(principal.getName());
        return ResponseEntity.ok(joinedCommunities);
    }

    @GetMapping("/slug/{slug}")
    public ResponseEntity<?> getCommunityBySlug(@PathVariable String slug, Principal principal) {
        CommunityResponse response = communityService.getCommunityBySlug(slug);

        if (principal != null) {
            boolean isBanned = communityService.isUserBanned(response.getId(), principal.getName());
            if (isBanned) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body("Bu topluluktan banlandığınız için erişiminiz engellenmiştir! 🚫");
            }
        }
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{communityId}/banned-users")
    public ResponseEntity<List<UserResponse>> getBannedUsersOfCommunity(@PathVariable Long communityId) {
        List<UserResponse> bannedUsers = communityService.getBannedUsersOfCommunity(communityId);
        return ResponseEntity.ok(bannedUsers);
    }

    @PostMapping("/{id}/join")
    public ResponseEntity<String> toggleJoinCommunity(@PathVariable Long id, Principal principal) {
        String message = communityService.toggleJoinCommunity(id, principal.getName());
        return ResponseEntity.ok(message);
    }

    @PutMapping("/{communityId}/promote/{targetUsername}")
    public ResponseEntity<String> promoteToAdmin(
            @PathVariable Long communityId,
            @PathVariable String targetUsername,
            Principal principal) {
        String message = communityService.promoteToAdmin(communityId, targetUsername, principal.getName());
        return ResponseEntity.ok(message);
    }

    @PutMapping("/{communityId}/demote/{targetUsername}")
    public ResponseEntity<String> demoteFromAdmin(
            @PathVariable Long communityId,
            @PathVariable String targetUsername,
            Principal principal) {
        String message = communityService.demoteFromAdmin(communityId, targetUsername, principal.getName());
        return ResponseEntity.ok(message);
    }

    @PutMapping("/{communityId}/ban/{targetUserId}")
    public ResponseEntity<String> banUserFromCommunity(
            @PathVariable("communityId") Long communityId,
            @PathVariable("targetUserId") Long targetUserId,
            Principal principal) {

        if (principal == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        String result = communityService.banUserFromCommunity(communityId, targetUserId, principal.getName());
        return ResponseEntity.ok(result);
    }

    @DeleteMapping("/{communityId}/unban/{username}")
    public ResponseEntity<String> unbanUser(
            @PathVariable Long communityId,
            @PathVariable String username,
            Principal principal) {
        String result = communityService.unbanUser(communityId, username, principal.getName());
        return ResponseEntity.ok(result);
    }

    @GetMapping("/{communityId}/members")
    public ResponseEntity<List<UserResponse>> getCommunityMembers(@PathVariable Long communityId) {
        List<UserResponse> members = communityService.getCommunityMembersList(communityId);
        return ResponseEntity.ok(members);
    }

    @DeleteMapping("/{communityId}/members/{userId}")
    public ResponseEntity<String> kickUser(
            @PathVariable Long communityId,
            @PathVariable Long userId,
            Principal principal) {
        communityService.kickUser(communityId, userId, principal.getName());
        return ResponseEntity.ok("Kullanıcı topluluktan başarıyla atıldı! 👢");
    }
}