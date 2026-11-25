package com.letswander.controller;

import com.letswander.model.Booking;
import com.letswander.model.CallbackRequest;
import com.letswander.model.TourPackage;
import com.letswander.service.AdminAuthService;
import com.letswander.service.CsvStorageService;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:3000", "http://127.0.0.1:3000", "*"})
public class TourController {

    private final CsvStorageService csvStorageService;
    private final AdminAuthService adminAuthService;

    public TourController(CsvStorageService csvStorageService, AdminAuthService adminAuthService) {
        this.csvStorageService = csvStorageService;
        this.adminAuthService = adminAuthService;
    }

    private boolean isAuthorized(String authHeader) {
        return adminAuthService.validateAuthorizationHeader(authHeader) != null;
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> health() {
        Map<String, Object> res = new HashMap<>();
        res.put("status", "UP");
        res.put("application", "Let's Wander - Tour & Travel Booking API");
        res.put("timestamp", System.currentTimeMillis());
        return ResponseEntity.ok(res);
    }

    // Public: Home page package listing
    @GetMapping("/packages")
    public ResponseEntity<List<TourPackage>> getPackages(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search
    ) {
        return ResponseEntity.ok(csvStorageService.getAllPackages(category, search));
    }

    // Admin Protected: Add new tour package
    @PostMapping("/packages")
    public ResponseEntity<?> createPackage(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @RequestBody TourPackage tourPackage
    ) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Admin authentication required."));
        }
        if (tourPackage == null || tourPackage.getTitle() == null || tourPackage.getTitle().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Package title is required"));
        }
        if (tourPackage.getCategory() == null || tourPackage.getCategory().isBlank()) {
            tourPackage.setCategory("International");
        }
        TourPackage created = csvStorageService.addPackage(tourPackage);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // Admin Protected: List all bookings
    @GetMapping("/bookings")
    public ResponseEntity<?> getBookings(
            @RequestHeader(value = "Authorization", required = false) String authHeader
    ) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Admin authentication required."));
        }
        return ResponseEntity.ok(csvStorageService.getAllBookings());
    }

    // Public: Customer submits a booking
    @PostMapping("/bookings")
    public ResponseEntity<?> createBooking(@RequestBody Booking booking) {
        if (booking == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Booking data is required"));
        }
        if (booking.getCustomerName() == null || booking.getCustomerName().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Customer name is required"));
        }
        if (booking.getEmail() == null || !booking.getEmail().contains("@")) {
            return ResponseEntity.badRequest().body(Map.of("error", "Valid email is required"));
        }
        if (booking.getPhone() == null || booking.getPhone().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Phone number is required"));
        }

        Booking created = csvStorageService.addBooking(booking);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // Admin Protected: List all callbacks
    @GetMapping("/callbacks")
    public ResponseEntity<?> getCallbacks(
            @RequestHeader(value = "Authorization", required = false) String authHeader
    ) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Admin authentication required."));
        }
        return ResponseEntity.ok(csvStorageService.getAllCallbacks());
    }

    // Public: Customer requests a callback
    @PostMapping("/callbacks")
    public ResponseEntity<?> createCallback(@RequestBody CallbackRequest callbackRequest) {
        if (callbackRequest == null || callbackRequest.getName() == null || callbackRequest.getName().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Name is required"));
        }
        if (callbackRequest.getPhone() == null || callbackRequest.getPhone().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Phone number is required"));
        }

        CallbackRequest created = csvStorageService.addCallback(callbackRequest);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // Admin Protected: Update booking status
    @PatchMapping("/bookings/{bookingId}/status")
    public ResponseEntity<?> updateBookingStatus(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @PathVariable String bookingId,
            @RequestBody Map<String, String> payload
    ) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Admin authentication required."));
        }
        String status = payload.get("status");
        if (status == null || status.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Status is required"));
        }
        boolean updated = csvStorageService.updateBookingStatus(bookingId, status);
        if (!updated) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(Map.of("bookingId", bookingId, "status", status));
    }

    // Admin Protected: Delete booking
    @DeleteMapping("/bookings/{bookingId}")
    public ResponseEntity<?> deleteBooking(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @PathVariable String bookingId
    ) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Admin authentication required."));
        }
        boolean deleted = csvStorageService.deleteBooking(bookingId);
        return ResponseEntity.ok(Map.of("bookingId", bookingId, "deleted", deleted));
    }

    // Admin Protected: Delete package
    @DeleteMapping("/packages/{id}")
    public ResponseEntity<?> deletePackage(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @PathVariable String id
    ) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Admin authentication required."));
        }
        boolean deleted = csvStorageService.deletePackage(id);
        return ResponseEntity.ok(Map.of("id", id, "deleted", deleted));
    }

    // Admin Protected: Delete callback
    @DeleteMapping("/callbacks/{id}")
    public ResponseEntity<?> deleteCallback(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @PathVariable String id
    ) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Admin authentication required."));
        }
        boolean deleted = csvStorageService.deleteCallback(id);
        return ResponseEntity.ok(Map.of("id", id, "deleted", deleted));
    }

    private Path getUploadsDir() throws IOException {
        Path dir;
        if (Files.exists(Paths.get("backend", "pom.xml"))) {
            dir = Paths.get("backend", "data", "uploads").toAbsolutePath().normalize();
        } else {
            dir = Paths.get("data", "uploads").toAbsolutePath().normalize();
        }
        if (!Files.exists(dir)) {
            Files.createDirectories(dir);
        }
        return dir;
    }

    // Admin Protected: Upload package image
    @PostMapping("/upload")
    public ResponseEntity<?> uploadImage(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @RequestParam("file") MultipartFile file
    ) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Admin authentication required."));
        }
        if (file == null || file.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Please select an image file."));
        }
        String contentType = file.getContentType();
        String original = file.getOriginalFilename() != null ? file.getOriginalFilename() : "image.jpg";
        String lowerName = original.toLowerCase();
        boolean validExt = lowerName.endsWith(".png") || lowerName.endsWith(".jpg") || lowerName.endsWith(".jpeg")
                || lowerName.endsWith(".webp") || lowerName.endsWith(".gif") || lowerName.endsWith(".avif")
                || lowerName.endsWith(".jfif") || lowerName.endsWith(".bmp");
        boolean validMime = contentType != null && contentType.startsWith("image/");

        if (!validMime && !validExt) {
            return ResponseEntity.badRequest().body(Map.of("error", "Only image files are allowed."));
        }

        try {
            Path uploadsDir = getUploadsDir();
            String ext = "";
            int dot = original.lastIndexOf('.');
            if (dot >= 0) {
                ext = original.substring(dot).replaceAll("[^a-zA-Z0-9.]", "");
            }
            if (ext.isEmpty()) ext = ".jpg";
            String filename = UUID.randomUUID().toString().substring(0, 12) + ext;
            Path target = uploadsDir.resolve(filename);
            Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);

            String imageUrl = "/api/uploads/" + filename;
            return ResponseEntity.ok(Map.of("imageUrl", imageUrl, "filename", filename));
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to save uploaded image."));
        }
    }

    // Public: Serve uploaded package images
    @GetMapping("/uploads/{filename:.+}")
    public ResponseEntity<Resource> serveImage(@PathVariable String filename) {
        try {
            if (filename.contains("..") || filename.contains("/") || filename.contains("\\")) {
                return ResponseEntity.badRequest().build();
            }
            Path file = getUploadsDir().resolve(filename).normalize();
            Resource resource = new UrlResource(file.toUri());
            if (!resource.exists() || !resource.isReadable()) {
                return ResponseEntity.notFound().build();
            }
            String contentType = Files.probeContentType(file);
            if (contentType == null) contentType = "image/jpeg";
            return ResponseEntity.ok()
                    .header(HttpHeaders.CACHE_CONTROL, "public, max-age=86400")
                    .contentType(MediaType.parseMediaType(contentType))
                    .body(resource);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
}
