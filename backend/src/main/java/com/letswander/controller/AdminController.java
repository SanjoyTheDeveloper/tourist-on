package com.letswander.controller;

import com.letswander.model.AdminUser;
import com.letswander.service.AdminAuthService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = {"http://localhost:3000", "http://127.0.0.1:3000", "*"})
public class AdminController {

    private final AdminAuthService adminAuthService;

    public AdminController(AdminAuthService adminAuthService) {
        this.adminAuthService = adminAuthService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> payload) {
        String userId = payload.get("userId");
        String password = payload.get("password");

        if (userId == null || userId.isBlank() || password == null || password.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "User ID and Password are required."));
        }

        String token = adminAuthService.login(userId, password);
        if (token == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Invalid User ID or Password."));
        }

        return ResponseEntity.ok(Map.of(
                "token", token,
                "userId", userId.trim(),
                "role", "ADMIN"
        ));
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(@RequestHeader(value = "Authorization", required = false) String authHeader) {
        String userId = adminAuthService.validateAuthorizationHeader(authHeader);
        if (userId == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Session expired or unauthorized."));
        }
        return ResponseEntity.ok(Map.of("authenticated", true, "userId", userId, "role", "ADMIN"));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(@RequestHeader(value = "Authorization", required = false) String authHeader) {
        adminAuthService.logout(authHeader);
        return ResponseEntity.ok(Map.of("loggedOut", true));
    }

    @GetMapping("/users")
    public ResponseEntity<?> listUsers(@RequestHeader(value = "Authorization", required = false) String authHeader) {
        String currentAdmin = adminAuthService.validateAuthorizationHeader(authHeader);
        if (currentAdmin == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Unauthorized"));
        }
        List<AdminUser> users = adminAuthService.getAllAdmins();
        return ResponseEntity.ok(users);
    }

    @PostMapping("/users")
    public ResponseEntity<?> createUser(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @RequestBody Map<String, String> payload
    ) {
        String currentAdmin = adminAuthService.validateAuthorizationHeader(authHeader);
        if (currentAdmin == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Unauthorized"));
        }

        String newUserId = payload.get("userId");
        String password = payload.get("password");

        if (newUserId == null || newUserId.isBlank() || password == null || password.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "User ID and Password are required."));
        }

        try {
            AdminUser created = adminAuthService.createAdmin(newUserId, password);
            return ResponseEntity.status(HttpStatus.CREATED).body(created);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
