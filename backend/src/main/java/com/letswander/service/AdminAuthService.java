package com.letswander.service;

import com.letswander.model.AdminUser;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.locks.ReentrantReadWriteLock;

@Service
public class AdminAuthService {

    @Value("${csv.data.dir:data}")
    private String configuredDir;

    private Path adminsFile;
    private final ReentrantReadWriteLock lock = new ReentrantReadWriteLock();
    private final Set<String> revokedTokens = ConcurrentHashMap.newKeySet();

    private static final String TOKEN_SECRET = "letswander-hmac-secret-2026-key";
    private static final String ADMINS_HEADER = "userId,passwordHash,role,createdAt";
    private static final DateTimeFormatter ISO_FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss");

    @PostConstruct
    public void init() {
        Path dir;
        if (Files.exists(Paths.get("backend", "pom.xml"))) {
            dir = Paths.get("backend", configuredDir).toAbsolutePath().normalize();
        } else {
            dir = Paths.get(configuredDir).toAbsolutePath().normalize();
        }
        try {
            if (!Files.exists(dir)) {
                Files.createDirectories(dir);
            }
            this.adminsFile = dir.resolve("admins.csv");
            if (!Files.exists(adminsFile) || Files.size(adminsFile) == 0) {
                String defaultHash = hashPassword("admin123");
                String now = LocalDateTime.now().format(ISO_FORMATTER);
                List<String> lines = List.of(
                    ADMINS_HEADER,
                    String.format("nabarat03.j@gmail.com,%s,ADMIN,%s", defaultHash, now)
                );
                Files.write(adminsFile, lines, StandardCharsets.UTF_8, StandardOpenOption.CREATE, StandardOpenOption.TRUNCATE_EXISTING, StandardOpenOption.SYNC);
            }
        } catch (IOException e) {
            throw new RuntimeException("Could not initialize admins.csv", e);
        }
    }

    public String login(String userId, String password) {
        if (userId == null || password == null) return null;
        String cleanUser = userId.trim();
        String expectedHash = hashPassword(password);

        lock.readLock().lock();
        try {
            if (!Files.exists(adminsFile)) return null;
            List<String> lines = Files.readAllLines(adminsFile, StandardCharsets.UTF_8);
            for (int i = 1; i < lines.size(); i++) {
                String line = lines.get(i).trim();
                if (line.isEmpty()) continue;
                String[] parts = line.split(",");
                if (parts.length >= 2 && parts[0].trim().equals(cleanUser) && parts[1].trim().equals(expectedHash)) {
                    return generateSignedToken(cleanUser);
                }
            }
            return null;
        } catch (IOException e) {
            throw new RuntimeException("Error reading admins.csv", e);
        } finally {
            lock.readLock().unlock();
        }
    }

    public String validateAuthorizationHeader(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return null;
        }
        String token = authHeader.substring(7).trim();
        if (revokedTokens.contains(token)) {
            return null;
        }
        return verifySignedToken(token);
    }

    public void logout(String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7).trim();
            revokedTokens.add(token);
        }
    }

    private String generateSignedToken(String userId) {
        String payload = Base64.getUrlEncoder().withoutPadding().encodeToString(userId.getBytes(StandardCharsets.UTF_8));
        String sig = signHmac(payload);
        return payload + "." + sig;
    }

    private String verifySignedToken(String token) {
        try {
            String[] parts = token.split("\\.");
            if (parts.length != 2) return null;
            String expectedSig = signHmac(parts[0]);
            if (!MessageDigest.isEqual(expectedSig.getBytes(StandardCharsets.UTF_8), parts[1].getBytes(StandardCharsets.UTF_8))) {
                return null;
            }
            return new String(Base64.getUrlDecoder().decode(parts[0]), StandardCharsets.UTF_8);
        } catch (Exception e) {
            return null;
        }
    }

    private String signHmac(String data) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(TOKEN_SECRET.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
            byte[] raw = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
            return Base64.getUrlEncoder().withoutPadding().encodeToString(raw);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    public List<AdminUser> getAllAdmins() {
        lock.readLock().lock();
        try {
            List<AdminUser> users = new ArrayList<>();
            if (!Files.exists(adminsFile)) return users;
            List<String> lines = Files.readAllLines(adminsFile, StandardCharsets.UTF_8);
            for (int i = 1; i < lines.size(); i++) {
                String line = lines.get(i).trim();
                if (line.isEmpty()) continue;
                String[] parts = line.split(",");
                if (parts.length >= 4) {
                    users.add(new AdminUser(parts[0].trim(), parts[2].trim(), parts[3].trim()));
                }
            }
            return users;
        } catch (IOException e) {
            throw new RuntimeException("Error reading admins.csv", e);
        } finally {
            lock.readLock().unlock();
        }
    }

    public AdminUser createAdmin(String userId, String password) {
        String cleanUser = userId.trim();
        if (cleanUser.contains(",") || cleanUser.isEmpty()) {
            throw new IllegalArgumentException("Invalid User ID");
        }
        if (password == null || password.length() < 4) {
            throw new IllegalArgumentException("Password must be at least 4 characters");
        }

        lock.writeLock().lock();
        try {
            List<String> lines = Files.exists(adminsFile) ? Files.readAllLines(adminsFile, StandardCharsets.UTF_8) : new ArrayList<>();
            for (int i = 1; i < lines.size(); i++) {
                String[] parts = lines.get(i).split(",");
                if (parts.length > 0 && parts[0].trim().equalsIgnoreCase(cleanUser)) {
                    throw new IllegalArgumentException("User ID already exists");
                }
            }

            String hash = hashPassword(password);
            String now = LocalDateTime.now().format(ISO_FORMATTER);
            String row = String.format("%s,%s,ADMIN,%s%n", cleanUser, hash, now);
            if (!Files.exists(adminsFile) || Files.size(adminsFile) == 0) {
                Files.writeString(adminsFile, ADMINS_HEADER + System.lineSeparator(), StandardCharsets.UTF_8, StandardOpenOption.CREATE, StandardOpenOption.SYNC);
            } else {
                byte[] bytes = Files.readAllBytes(adminsFile);
                if (bytes.length > 0 && bytes[bytes.length - 1] != '\n') {
                    Files.writeString(adminsFile, System.lineSeparator(), StandardCharsets.UTF_8, StandardOpenOption.APPEND, StandardOpenOption.SYNC);
                }
            }
            Files.writeString(adminsFile, row, StandardCharsets.UTF_8, StandardOpenOption.CREATE, StandardOpenOption.APPEND, StandardOpenOption.SYNC);
            return new AdminUser(cleanUser, "ADMIN", now);
        } catch (IOException e) {
            throw new RuntimeException("Error writing to admins.csv", e);
        } finally {
            lock.writeLock().unlock();
        }
    }

    private String hashPassword(String password) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] hash = md.digest(("letswander-salt:" + password).getBytes(StandardCharsets.UTF_8));
            StringBuilder hex = new StringBuilder();
            for (byte b : hash) {
                hex.append(String.format("%02x", b));
            }
            return hex.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException(e);
        }
    }
}
