package com.linkedin.network.controller;

import com.linkedin.network.dto.*;
import com.linkedin.network.service.NetworkService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/network")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "Network Management", description = "APIs for connections and following")
public class NetworkController {

    private final NetworkService networkService;

    @PostMapping("/connections")
    @Operation(summary = "Send connection request")
    public ResponseEntity<ApiResponse<ConnectionDTO>> sendConnectionRequest(
            @Valid @RequestBody ConnectionDTO connectionDTO) {
        return ResponseEntity.ok(networkService.sendConnectionRequest(connectionDTO));
    }

    @PutMapping("/connections/{connectionId}/accept")
    @Operation(summary = "Accept connection request")
    public ResponseEntity<ApiResponse<ConnectionDTO>> acceptConnection(
            @PathVariable Long connectionId, @RequestParam Long userId) {
        return ResponseEntity.ok(networkService.acceptConnection(connectionId, userId));
    }

    @PutMapping("/connections/{connectionId}/reject")
    @Operation(summary = "Reject connection request")
    public ResponseEntity<ApiResponse<ConnectionDTO>> rejectConnection(
            @PathVariable Long connectionId, @RequestParam Long userId) {
        return ResponseEntity.ok(networkService.rejectConnection(connectionId, userId));
    }

    @GetMapping("/connections/{userId}")
    @Operation(summary = "Get user connections")
    public ResponseEntity<ApiResponse<java.util.List<ConnectionDTO>>> getConnections(
            @PathVariable Long userId) {
        return ResponseEntity.ok(networkService.getConnections(userId));
    }

    @GetMapping("/connections/pending/{userId}")
    @Operation(summary = "Get pending connection requests")
    public ResponseEntity<ApiResponse<java.util.List<ConnectionDTO>>> getPendingRequests(
            @PathVariable Long userId) {
        return ResponseEntity.ok(networkService.getPendingRequests(userId));
    }

    @PostMapping("/follow")
    @Operation(summary = "Follow a user")
    public ResponseEntity<ApiResponse<FollowDTO>> followUser(@Valid @RequestBody FollowDTO followDTO) {
        return ResponseEntity.ok(networkService.followUser(followDTO));
    }

    @DeleteMapping("/follow")
    @Operation(summary = "Unfollow a user")
    public ResponseEntity<ApiResponse<Void>> unfollowUser(
            @RequestParam Long followerId, @RequestParam Long followingId) {
        return ResponseEntity.ok(networkService.unfollowUser(followerId, followingId));
    }

    @GetMapping("/following/{userId}")
    @Operation(summary = "Get users that a user is following")
    public ResponseEntity<ApiResponse<java.util.List<FollowDTO>>> getFollowing(@PathVariable Long userId) {
        return ResponseEntity.ok(networkService.getFollowing(userId));
    }

    @GetMapping("/followers/{userId}")
    @Operation(summary = "Get user's followers")
    public ResponseEntity<ApiResponse<java.util.List<FollowDTO>>> getFollowers(@PathVariable Long userId) {
        return ResponseEntity.ok(networkService.getFollowers(userId));
    }
}

