package com.hospital.config.controller;

import com.hospital.config.model.User;
import com.hospital.config.repository.UserRepository;
import org.hyperledger.fabric.gateway.Contract;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/config")
public class ConfigController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private Contract fabricContract;

    @PostMapping("/users")
    public ResponseEntity<User> createUser(@RequestBody User user) throws Exception {
        String userJson = "{\"id\":" + user.getId() + ",\"username\":\"" + user.getUsername() + "\",\"roles\":[" + String.join(",", user.getRoles()) + "]}";
        fabricContract.submitTransaction("createUser", userJson);
        user.setPassword(null); // Ne pas sauvegarder le mot de passe en clair
        return ResponseEntity.ok(userRepository.save(user));
    }

    @PutMapping("/users/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody User user) throws Exception {
        User existingUser = userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found with id: " + id));
        existingUser.setUsername(user.getUsername());
        existingUser.setRoles(user.getRoles());
        String userJson = "{\"id\":" + id + ",\"username\":\"" + user.getUsername() + "\",\"roles\":[" + String.join(",", user.getRoles()) + "]}";
        fabricContract.submitTransaction("updateUser", userJson);
        return ResponseEntity.ok(userRepository.save(existingUser));
    }
}

