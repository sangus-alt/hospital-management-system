package com.hospital.config.controller;

import com.hospital.config.model.SystemConfig;
import com.hospital.config.model.User;
import com.hospital.config.service.ConfigService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/config")
public class ConfigController {
    @Autowired
    private ConfigService configService;

    @PostMapping("/config")
    public ResponseEntity<SystemConfig> createConfig(@RequestBody SystemConfig config) {
        return ResponseEntity.ok(configService.createConfig(config));
    }

    @PutMapping("/config/{id}")
    public ResponseEntity<SystemConfig> updateConfig(@PathVariable Long id, @RequestBody SystemConfig config) {
        return ResponseEntity.ok(configService.updateConfig(id, config));
    }

    @GetMapping("/configs")
    public ResponseEntity<List<SystemConfig>> getAllConfigs() {
        return ResponseEntity.ok(configService.getAllConfigs());
    }

    @DeleteMapping("/config/{id}")
    public ResponseEntity<Void> deleteConfig(@PathVariable Long id) {
        configService.getAllConfigs().removeIf(c -> c.getId().equals(id));
        try {
            fabricContract.submitTransaction("logConfigDeletion",
                id.toString(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return ResponseEntity.ok().build();
    }

    @PostMapping("/user")
    public ResponseEntity<User> createUser(@RequestBody User user) {
        return ResponseEntity.ok(configService.createUser(user));
    }

    @PutMapping("/user/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody User user) {
        return ResponseEntity.ok(configService.updateUser(id, user));
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(configService.getAllUsers());
    }

    @DeleteMapping("/user/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userRepository.deleteById(id);
        try {
            fabricContract.submitTransaction("logUserDeletion",
                id.toString(),
                LocalDateTime.now().toString());
        } catch (Exception e) {
            System.err.println("Failed to log to Fabric: " + e.getMessage());
        }
        return ResponseEntity.ok().build();
    }
}
