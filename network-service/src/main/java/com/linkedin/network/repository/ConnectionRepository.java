package com.linkedin.network.repository;

import com.linkedin.network.entity.Connection;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ConnectionRepository extends JpaRepository<Connection, Long> {
    List<Connection> findByUserId(Long userId);
    List<Connection> findByConnectedUserId(Long connectedUserId);
    Optional<Connection> findByUserIdAndConnectedUserId(Long userId, Long connectedUserId);
    List<Connection> findByUserIdAndStatus(Long userId, Connection.ConnectionStatus status);
    List<Connection> findByConnectedUserIdAndStatus(Long connectedUserId, Connection.ConnectionStatus status);
}

