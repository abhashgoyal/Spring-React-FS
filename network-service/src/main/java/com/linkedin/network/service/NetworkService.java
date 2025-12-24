package com.linkedin.network.service;

import com.linkedin.network.dto.*;
import com.linkedin.network.entity.Connection;
import com.linkedin.network.entity.Follow;
import com.linkedin.network.exception.ConnectionNotFoundException;
import com.linkedin.network.repository.ConnectionRepository;
import com.linkedin.network.repository.FollowRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class NetworkService {

    private final ConnectionRepository connectionRepository;
    private final FollowRepository followRepository;
    private final ModelMapper modelMapper;

    @Transactional
    public ApiResponse<ConnectionDTO> sendConnectionRequest(ConnectionDTO connectionDTO) {
        log.info("Sending connection request from {} to {}", 
                connectionDTO.getUserId(), connectionDTO.getConnectedUserId());

        if (connectionDTO.getUserId().equals(connectionDTO.getConnectedUserId())) {
            throw new RuntimeException("Cannot connect to yourself");
        }

        // Check if connection already exists
        connectionRepository.findByUserIdAndConnectedUserId(
                connectionDTO.getUserId(), connectionDTO.getConnectedUserId())
                .ifPresent(conn -> {
                    throw new RuntimeException("Connection request already exists");
                });

        Connection connection = modelMapper.map(connectionDTO, Connection.class);
        connection.setStatus(Connection.ConnectionStatus.PENDING);
        connection.setCreatedAt(LocalDateTime.now());
        connection.setUpdatedAt(LocalDateTime.now());

        Connection savedConnection = connectionRepository.save(connection);
        ConnectionDTO response = modelMapper.map(savedConnection, ConnectionDTO.class);
        return ApiResponse.success("Connection request sent successfully", response);
    }

    @Transactional
    public ApiResponse<ConnectionDTO> acceptConnection(Long connectionId, Long userId) {
        Connection connection = connectionRepository.findById(connectionId)
                .orElseThrow(() -> new ConnectionNotFoundException("Connection not found"));

        if (!connection.getConnectedUserId().equals(userId)) {
            throw new RuntimeException("Unauthorized to accept this connection");
        }

        connection.setStatus(Connection.ConnectionStatus.ACCEPTED);
        connection.setUpdatedAt(LocalDateTime.now());
        Connection savedConnection = connectionRepository.save(connection);

        ConnectionDTO response = modelMapper.map(savedConnection, ConnectionDTO.class);
        return ApiResponse.success("Connection accepted successfully", response);
    }

    @Transactional
    public ApiResponse<ConnectionDTO> rejectConnection(Long connectionId, Long userId) {
        Connection connection = connectionRepository.findById(connectionId)
                .orElseThrow(() -> new ConnectionNotFoundException("Connection not found"));

        if (!connection.getConnectedUserId().equals(userId)) {
            throw new RuntimeException("Unauthorized to reject this connection");
        }

        connection.setStatus(Connection.ConnectionStatus.REJECTED);
        connection.setUpdatedAt(LocalDateTime.now());
        Connection savedConnection = connectionRepository.save(connection);

        ConnectionDTO response = modelMapper.map(savedConnection, ConnectionDTO.class);
        return ApiResponse.success("Connection rejected successfully", response);
    }

    public ApiResponse<List<ConnectionDTO>> getConnections(Long userId) {
        List<Connection> connections = connectionRepository.findByUserIdAndStatus(
                userId, Connection.ConnectionStatus.ACCEPTED);
        List<ConnectionDTO> connectionDTOs = connections.stream()
                .map(conn -> modelMapper.map(conn, ConnectionDTO.class))
                .collect(Collectors.toList());
        return ApiResponse.success("Connections retrieved successfully", connectionDTOs);
    }

    public ApiResponse<List<ConnectionDTO>> getPendingRequests(Long userId) {
        List<Connection> pending = connectionRepository.findByConnectedUserIdAndStatus(
                userId, Connection.ConnectionStatus.PENDING);
        List<ConnectionDTO> pendingDTOs = pending.stream()
                .map(conn -> modelMapper.map(conn, ConnectionDTO.class))
                .collect(Collectors.toList());
        return ApiResponse.success("Pending requests retrieved successfully", pendingDTOs);
    }

    @Transactional
    public ApiResponse<FollowDTO> followUser(FollowDTO followDTO) {
        log.info("User {} following user {}", followDTO.getFollowerId(), followDTO.getFollowingId());

        if (followDTO.getFollowerId().equals(followDTO.getFollowingId())) {
            throw new RuntimeException("Cannot follow yourself");
        }

        if (followRepository.existsByFollowerIdAndFollowingId(
                followDTO.getFollowerId(), followDTO.getFollowingId())) {
            throw new RuntimeException("Already following this user");
        }

        Follow follow = modelMapper.map(followDTO, Follow.class);
        follow.setCreatedAt(LocalDateTime.now());
        Follow savedFollow = followRepository.save(follow);

        FollowDTO response = modelMapper.map(savedFollow, FollowDTO.class);
        return ApiResponse.success("Successfully following user", response);
    }

    @Transactional
    public ApiResponse<Void> unfollowUser(Long followerId, Long followingId) {
        Follow follow = followRepository.findByFollowerIdAndFollowingId(followerId, followingId)
                .orElseThrow(() -> new RuntimeException("Not following this user"));

        followRepository.delete(follow);
        return ApiResponse.success("Successfully unfollowed user", null);
    }

    public ApiResponse<List<FollowDTO>> getFollowing(Long userId) {
        List<Follow> following = followRepository.findByFollowerId(userId);
        List<FollowDTO> followingDTOs = following.stream()
                .map(follow -> modelMapper.map(follow, FollowDTO.class))
                .collect(Collectors.toList());
        return ApiResponse.success("Following list retrieved successfully", followingDTOs);
    }

    public ApiResponse<List<FollowDTO>> getFollowers(Long userId) {
        List<Follow> followers = followRepository.findByFollowingId(userId);
        List<FollowDTO> followerDTOs = followers.stream()
                .map(follow -> modelMapper.map(follow, FollowDTO.class))
                .collect(Collectors.toList());
        return ApiResponse.success("Followers list retrieved successfully", followerDTOs);
    }
}

