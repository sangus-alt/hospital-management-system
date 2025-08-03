package com.hospital.config.service;

import com.hospital.config.model.SystemConfig;
import com.hospital.config.model.User;
import com.hospital.config.repository.SystemConfigRepository;
import com.hospital.config.repository.UserRepository;
import org.hyperledger.fabric.gateway.Contract;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ConfigService {
    @Autowired
    private SystemConfigRepository configRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private Contract fabricContract;

    public SystemConfig createConfig(SystemConfig config) {
        SystemConfig savedConfig = configRepository.save(config);

        try {
            fabricContract.submitTransaction("logConfigCreation",
                savedConfig.getId().toString(),
                savedConfig.getKey(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedConfig;
    }

    public User createUser(User user) {
        User savedUser = userRepository.save(user);

        try {
            fabricContract.submitTransaction("logUserCreation",
                savedUser.getId().toString(),
                savedUser.getUsername(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return savedUser;
    }

    public List<SystemConfig> getAllConfigs() {
        return configRepository.findAll();
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public SystemConfig updateConfig(Long id, SystemConfig config) {
        SystemConfig existing = configRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Config not found"));
        existing.setKey(config.getKey());
        existing.setValue(config.getValue());
        existing.setDescription(config.getDescription());
        SystemConfig updatedConfig = configRepository.save(existing);

        try {
            fabricContract.submitTransaction("logConfigUpdate",
                updatedConfig.getId().toString(),
                updatedConfig.getKey(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return updatedConfig;
    }

    public User updateUser(Long id, User user) {
        User existing = userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found"));
        existing.setUsername(user.getUsername());
        existing.setPassword(user.getPassword());
        existing.setFullName(user.getFullName());
        existing.setRoles(user.getRoles());
        User updatedUser = userRepository.save(existing);

        try {
            fabricContract.submitTransaction("logUserUpdate",
                updatedUser.getId().toString(),
                updatedUser.getUsername(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return updatedUser;
    }
}