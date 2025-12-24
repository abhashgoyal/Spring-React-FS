package com.linkedin.user.controller;

import com.linkedin.user.dto.*;
import com.linkedin.user.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "User Management", description = "APIs for user registration, login, and profile management")
public class UserController {

    private final UserService userService;

    @PostMapping("/register")
    @Operation(summary = "Register a new user")
    public ResponseEntity<ApiResponse<UserProfileDTO>> register(
            @Valid @RequestBody UserRegistrationDTO registrationDTO) {
        log.info("Registration request received for email: {}", registrationDTO.getEmail());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(userService.register(registrationDTO));
    }

    @PostMapping("/login")
    @Operation(summary = "User login")
    public ResponseEntity<ApiResponse<UserProfileDTO>> login(
            @Valid @RequestBody LoginDTO loginDTO) {
        log.info("Login request received for email: {}", loginDTO.getEmail());
        return ResponseEntity.ok(userService.login(loginDTO));
    }

    @GetMapping("/profile/{userId}")
    @Operation(summary = "Get user profile")
    public ResponseEntity<ApiResponse<UserProfileDTO>> getProfile(@PathVariable Long userId) {
        return ResponseEntity.ok(userService.getProfile(userId));
    }

    @PutMapping("/profile/{userId}")
    @Operation(summary = "Update user profile")
    public ResponseEntity<ApiResponse<UserProfileDTO>> updateProfile(
            @PathVariable Long userId,
            @Valid @RequestBody ProfileUpdateDTO updateDTO) {
        return ResponseEntity.ok(userService.updateProfile(userId, updateDTO));
    }

    @GetMapping
    @Operation(summary = "Get all users")
    public ResponseEntity<ApiResponse<java.util.List<UserProfileDTO>>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }
}

