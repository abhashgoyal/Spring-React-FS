package com.linkedin.user.service;

import com.linkedin.user.dto.*;
import com.linkedin.user.entity.User;
import com.linkedin.user.exception.*;
import com.linkedin.user.repository.UserRepository;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.modelmapper.ModelMapper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class UserService {

    private final UserRepository userRepository;
    private final ModelMapper modelMapper;
    private final PasswordEncoder passwordEncoder;
    private static final int MAX_LOGIN_ATTEMPTS = 3;
    private static final int LOCKOUT_DURATION_SECONDS = 60;

    @Transactional
    public ApiResponse<UserProfileDTO> register(UserRegistrationDTO registrationDTO) {
        log.info("Registering user with email: {}", registrationDTO.getEmail());

        if (!registrationDTO.getPassword().equals(registrationDTO.getConfirmPassword())) {
            throw new AuthenticationException("Passwords do not match");
        }

        if (userRepository.existsByEmail(registrationDTO.getEmail())) {
            throw new EmailAlreadyExistsException("Email already exists");
        }

        User user = modelMapper.map(registrationDTO, User.class);
        user.setPassword(passwordEncoder.encode(registrationDTO.getPassword()));
        user.setCreatedAt(LocalDateTime.now());
        user.setUpdatedAt(LocalDateTime.now());

        User savedUser = userRepository.save(user);
        UserProfileDTO profileDTO = modelMapper.map(savedUser, UserProfileDTO.class);

        log.info("User registered successfully with id: {}", savedUser.getId());
        return ApiResponse.success("Registration successful", profileDTO);
    }

    @CircuitBreaker(name = "loginCircuitBreaker", fallbackMethod = "loginFallback")
    @Transactional
    public ApiResponse<UserProfileDTO> login(LoginDTO loginDTO) {
        log.info("Login attempt for email: {}", loginDTO.getEmail());

        User user = userRepository.findByEmail(loginDTO.getEmail())
                .orElseThrow(() -> {
                    log.warn("Login failed: User not found with email: {}", loginDTO.getEmail());
                    return new AuthenticationException("Invalid credentials");
                });

        // Check if account is locked
        if (user.getAccountLockedUntil() != null && 
            user.getAccountLockedUntil().isAfter(LocalDateTime.now())) {
            long secondsRemaining = java.time.Duration.between(
                LocalDateTime.now(), user.getAccountLockedUntil()).getSeconds();
            throw new AccountLockedException(
                String.format("Account locked. Please try again after %d seconds", secondsRemaining));
        }

        // Check password
        if (!passwordEncoder.matches(loginDTO.getPassword(), user.getPassword())) {
            handleFailedLogin(user);
            throw new AuthenticationException("Invalid credentials");
        }

        // Reset failed attempts on successful login
        user.setFailedLoginAttempts(0);
        user.setLastFailedLoginAttempt(null);
        user.setAccountLockedUntil(null);
        userRepository.save(user);

        UserProfileDTO profileDTO = modelMapper.map(user, UserProfileDTO.class);
        log.info("Login successful for user id: {}", user.getId());
        return ApiResponse.success("Login successful", profileDTO);
    }

    private void handleFailedLogin(User user) {
        user.setFailedLoginAttempts(user.getFailedLoginAttempts() + 1);
        user.setLastFailedLoginAttempt(LocalDateTime.now());

        if (user.getFailedLoginAttempts() >= MAX_LOGIN_ATTEMPTS) {
            // Check if attempts were within 30 seconds
            if (user.getLastFailedLoginAttempt() != null &&
                user.getLastFailedLoginAttempt().isBefore(LocalDateTime.now().minusSeconds(30))) {
                // Reset if more than 30 seconds passed
                user.setFailedLoginAttempts(1);
            } else {
                // Lock account for 1 minute
                user.setAccountLockedUntil(LocalDateTime.now().plusSeconds(LOCKOUT_DURATION_SECONDS));
                log.warn("Account locked for user: {}", user.getEmail());
            }
        }

        userRepository.save(user);
    }

    public ApiResponse<UserProfileDTO> loginFallback(LoginDTO loginDTO, Exception ex) {
        log.error("Circuit breaker opened for login. Fallback triggered: {}", ex.getMessage());
        return ApiResponse.error("Service temporarily unavailable. Please try again later.");
    }

    public ApiResponse<UserProfileDTO> getProfile(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found"));
        UserProfileDTO profileDTO = modelMapper.map(user, UserProfileDTO.class);
        return ApiResponse.success("Profile retrieved successfully", profileDTO);
    }

    @Transactional
    public ApiResponse<UserProfileDTO> updateProfile(Long userId, ProfileUpdateDTO updateDTO) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        if (updateDTO.getFirstName() != null) {
            user.setFirstName(updateDTO.getFirstName());
        }
        if (updateDTO.getLastName() != null) {
            user.setLastName(updateDTO.getLastName());
        }
        if (updateDTO.getHeadline() != null) {
            user.setHeadline(updateDTO.getHeadline());
        }
        if (updateDTO.getJobTitle() != null) {
            user.setJobTitle(updateDTO.getJobTitle());
        }
        if (updateDTO.getLocation() != null) {
            user.setLocation(updateDTO.getLocation());
        }
        if (updateDTO.getSummary() != null) {
            user.setSummary(updateDTO.getSummary());
        }
        if (updateDTO.getProfilePhotoUrl() != null) {
            user.setProfilePhotoUrl(updateDTO.getProfilePhotoUrl());
        }
        if (updateDTO.getEducation() != null) {
            user.setEducation(updateDTO.getEducation());
        }

        user.setUpdatedAt(LocalDateTime.now());
        user.setProfileSetupComplete(true);

        User updatedUser = userRepository.save(user);
        UserProfileDTO profileDTO = modelMapper.map(updatedUser, UserProfileDTO.class);

        return ApiResponse.success("Profile updated successfully", profileDTO);
    }

    public ApiResponse<List<UserProfileDTO>> getAllUsers() {
        List<User> users = userRepository.findAll();
        List<UserProfileDTO> profiles = users.stream()
                .map(user -> modelMapper.map(user, UserProfileDTO.class))
                .collect(Collectors.toList());
        return ApiResponse.success("Users retrieved successfully", profiles);
    }
}

