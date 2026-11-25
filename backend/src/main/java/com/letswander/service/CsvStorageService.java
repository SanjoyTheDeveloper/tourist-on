package com.letswander.service;

import com.letswander.model.Booking;
import com.letswander.model.CallbackRequest;
import com.letswander.model.TourPackage;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.concurrent.locks.ReentrantReadWriteLock;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class CsvStorageService {

    @Value("${csv.data.dir:data}")
    private String configuredDir;

    private Path dataDirectory;
    private final ReentrantReadWriteLock pkgLock = new ReentrantReadWriteLock();
    private final ReentrantReadWriteLock bookLock = new ReentrantReadWriteLock();
    private final ReentrantReadWriteLock callLock = new ReentrantReadWriteLock();

    private static final String PACKAGES_HEADER = "id,title,category,duration,price,rating,location,imageUrl";
    private static final String BOOKINGS_HEADER = "bookingId,packageId,packageTitle,customerName,email,phone,travelDate,guests,status,createdAt";
    private static final String CALLBACKS_HEADER = "id,name,phone,destination,preferredDate,notes,createdAt";

    private static final DateTimeFormatter ISO_FORMATTER = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss");

    @PostConstruct
    public void init() {
        // Resolve backend/data consistently regardless of working directory
        Path dir;
        if (Files.exists(Paths.get("backend", "pom.xml"))) {
            dir = Paths.get("backend", configuredDir).toAbsolutePath().normalize();
        } else {
            dir = Paths.get(configuredDir).toAbsolutePath().normalize();
        }
        this.dataDirectory = dir;

        try {
            if (!Files.exists(dataDirectory)) {
                Files.createDirectories(dataDirectory);
            }
            initPackagesCsv();
            initBookingsCsv();
            initCallbacksCsv();
        } catch (IOException e) {
            throw new RuntimeException("Could not initialize CSV storage directory: " + dataDirectory, e);
        }
    }

    private void initPackagesCsv() throws IOException {
        Path file = dataDirectory.resolve("packages.csv");
        if (!Files.exists(file) || Files.size(file) == 0) {
            List<String> lines = List.of(
                PACKAGES_HEADER,
                "PKG-001,\"Maldives Luxury Escape\",\"International\",\"4N / 5D\",75000.00,4.9,\"Maldives\",\"https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80\"",
                "PKG-002,\"Enchanting Turkey & Cappadocia\",\"International\",\"6N / 7D\",65000.00,4.8,\"Turkey\",\"https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80\"",
                "PKG-003,\"Paris Romance & Swiss Alps\",\"International\",\"7N / 8D\",85000.00,4.9,\"Europe\",\"https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80\"",
                "PKG-004,\"Glorious Greece & Santorini Island\",\"International\",\"5N / 6D\",70000.00,4.8,\"Greece\",\"https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80\"",
                "PKG-005,\"Dubai Dazzle & Desert Safari\",\"International\",\"4N / 5D\",55000.00,4.7,\"Dubai\",\"https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80\"",
                "PKG-006,\"Thailand Tropical Beach Paradise\",\"International\",\"5N / 6D\",42000.00,4.7,\"Thailand\",\"https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80\"",
                "PKG-007,\"Cox's Bazar Longest Sea Beach\",\"Domestic\",\"3N / 4D\",12000.00,4.8,\"Cox's Bazar\",\"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80\"",
                "PKG-008,\"Sajek Valley Cloud Kingdom\",\"Domestic\",\"2N / 3D\",9500.00,4.9,\"Sajek Valley\",\"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80\"",
                "PKG-009,\"Tea Gardens & Waterfalls of Sylhet\",\"Domestic\",\"3N / 4D\",11000.00,4.7,\"Sylhet\",\"https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80\"",
                "PKG-010,\"Saint Martin Coral Island Getaway\",\"Domestic\",\"3N / 4D\",14500.00,4.9,\"Saint Martin\",\"https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=800&q=80\""
            );
            Files.write(file, lines, StandardCharsets.UTF_8, StandardOpenOption.CREATE, StandardOpenOption.TRUNCATE_EXISTING, StandardOpenOption.SYNC);
        }
    }

    private void initBookingsCsv() throws IOException {
        Path file = dataDirectory.resolve("bookings.csv");
        if (!Files.exists(file) || Files.size(file) == 0) {
            List<String> lines = List.of(
                BOOKINGS_HEADER,
                "BK-1001,PKG-001,\"Maldives Luxury Escape\",\"Sarah Jenkins\",\"sarah.j@example.com\",\"+1 555-234-5678\",\"2026-12-15\",2,\"Confirmed\",\"2026-11-20T14:30:00\"",
                "BK-1002,PKG-007,\"Cox's Bazar Longest Sea Beach\",\"Tanvir Ahmed\",\"tanvir@example.com\",\"+880 1712-345678\",\"2026-12-24\",4,\"Confirmed\",\"2026-11-22T10:15:00\""
            );
            Files.write(file, lines, StandardCharsets.UTF_8, StandardOpenOption.CREATE, StandardOpenOption.TRUNCATE_EXISTING, StandardOpenOption.SYNC);
        }
    }

    private void initCallbacksCsv() throws IOException {
        Path file = dataDirectory.resolve("callbacks.csv");
        if (!Files.exists(file) || Files.size(file) == 0) {
            List<String> lines = List.of(
                CALLBACKS_HEADER,
                "CB-2001,\"Michael Clark\",\"+1 555-987-6543\",\"Europe\",\"2026-12-28\",\"Interested in 10-day honeymoon package\",\"2026-11-21T16:45:00\""
            );
            Files.write(file, lines, StandardCharsets.UTF_8, StandardOpenOption.CREATE, StandardOpenOption.TRUNCATE_EXISTING, StandardOpenOption.SYNC);
        }
    }

    public List<TourPackage> getAllPackages(String categoryFilter, String searchFilter) {
        pkgLock.readLock().lock();
        try {
            Path file = dataDirectory.resolve("packages.csv");
            List<TourPackage> list = new ArrayList<>();
            if (!Files.exists(file)) return list;

            List<String> lines = Files.readAllLines(file, StandardCharsets.UTF_8);
            for (int i = 1; i < lines.size(); i++) {
                String line = lines.get(i).trim();
                if (line.isEmpty()) continue;
                String[] parts = parseCsvLine(line);
                if (parts.length >= 8) {
                    TourPackage pkg = new TourPackage(
                        parts[0],
                        parts[1],
                        parts[2],
                        parts[3],
                        parseDouble(parts[4], 0.0),
                        parseDouble(parts[5], 0.0),
                        parts[6],
                        parts[7]
                    );

                    boolean matchCategory = (categoryFilter == null || categoryFilter.isBlank() ||
                            categoryFilter.equalsIgnoreCase("All") ||
                            pkg.getCategory().equalsIgnoreCase(categoryFilter.trim()));

                    boolean matchSearch = (searchFilter == null || searchFilter.isBlank() ||
                            pkg.getTitle().toLowerCase().contains(searchFilter.trim().toLowerCase()) ||
                            pkg.getLocation().toLowerCase().contains(searchFilter.trim().toLowerCase()));

                    if (matchCategory && matchSearch) {
                        list.add(pkg);
                    }
                }
            }
            return list;
        } catch (IOException e) {
            throw new RuntimeException("Error reading packages.csv", e);
        } finally {
            pkgLock.readLock().unlock();
        }
    }

    public TourPackage addPackage(TourPackage pkg) {
        pkgLock.writeLock().lock();
        try {
            Path file = dataDirectory.resolve("packages.csv");
            List<String> existing = Files.exists(file) ? Files.readAllLines(file, StandardCharsets.UTF_8) : new ArrayList<>();

            int maxId = 0;
            Pattern p = Pattern.compile("PKG-(\\d+)");
            for (int i = 1; i < existing.size(); i++) {
                String line = existing.get(i).trim();
                if (line.isEmpty()) continue;
                String[] parts = parseCsvLine(line);
                if (parts.length > 0) {
                    Matcher m = p.matcher(parts[0]);
                    if (m.find()) {
                        try {
                            int num = Integer.parseInt(m.group(1));
                            if (num > maxId) maxId = num;
                        } catch (NumberFormatException ignored) {}
                    }
                }
            }

            String id = String.format("PKG-%03d", maxId + 1);
            pkg.setId(id);

            if (pkg.getRating() == null || pkg.getRating() <= 0) {
                pkg.setRating(4.8);
            }
            if (pkg.getImageUrl() == null || pkg.getImageUrl().isBlank()) {
                pkg.setImageUrl("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80");
            }

            String csvRow = String.format(Locale.US, "%s,%s,%s,%s,%.2f,%.1f,%s,%s%n",
                sanitize(pkg.getId()),
                sanitize(pkg.getTitle()),
                sanitize(pkg.getCategory()),
                sanitize(pkg.getDuration()),
                pkg.getPrice() != null ? pkg.getPrice() : 0.0,
                pkg.getRating(),
                sanitize(pkg.getLocation()),
                sanitize(pkg.getImageUrl())
            );

            appendRowSafely(file, PACKAGES_HEADER, csvRow);

            return pkg;
        } catch (IOException e) {
            throw new RuntimeException("Error writing to packages.csv", e);
        } finally {
            pkgLock.writeLock().unlock();
        }
    }

    public List<Booking> getAllBookings() {
        bookLock.readLock().lock();
        try {
            Path file = dataDirectory.resolve("bookings.csv");
            List<Booking> list = new ArrayList<>();
            if (!Files.exists(file)) return list;

            List<String> lines = Files.readAllLines(file, StandardCharsets.UTF_8);
            for (int i = 1; i < lines.size(); i++) {
                String line = lines.get(i).trim();
                if (line.isEmpty()) continue;
                String[] parts = parseCsvLine(line);
                if (parts.length >= 10) {
                    list.add(new Booking(
                        parts[0],
                        parts[1],
                        parts[2],
                        parts[3],
                        parts[4],
                        parts[5],
                        parts[6],
                        parseInt(parts[7], 1),
                        parts[8],
                        parts[9]
                    ));
                }
            }
            return list;
        } catch (IOException e) {
            throw new RuntimeException("Error reading bookings.csv", e);
        } finally {
            bookLock.readLock().unlock();
        }
    }

    public Booking addBooking(Booking booking) {
        bookLock.writeLock().lock();
        try {
            Path file = dataDirectory.resolve("bookings.csv");
            List<String> existing = Files.exists(file) ? Files.readAllLines(file, StandardCharsets.UTF_8) : new ArrayList<>();

            int maxId = 1000;
            Pattern p = Pattern.compile("BK-(\\d+)");
            for (int i = 1; i < existing.size(); i++) {
                String line = existing.get(i).trim();
                if (line.isEmpty()) continue;
                String[] parts = parseCsvLine(line);
                if (parts.length > 0) {
                    Matcher m = p.matcher(parts[0]);
                    if (m.find()) {
                        try {
                            int num = Integer.parseInt(m.group(1));
                            if (num > maxId) maxId = num;
                        } catch (NumberFormatException ignored) {}
                    }
                }
            }

            String id = "BK-" + (maxId + 1);
            booking.setBookingId(id);

            if (booking.getStatus() == null || booking.getStatus().isBlank()) {
                booking.setStatus("Confirmed");
            }
            if (booking.getGuests() == null || booking.getGuests() <= 0) {
                booking.setGuests(1);
            }
            if (booking.getCreatedAt() == null || booking.getCreatedAt().isBlank()) {
                booking.setCreatedAt(LocalDateTime.now().format(ISO_FORMATTER));
            }

            String csvRow = String.format(Locale.US, "%s,%s,%s,%s,%s,%s,%s,%d,%s,%s%n",
                sanitize(booking.getBookingId()),
                sanitize(booking.getPackageId()),
                sanitize(booking.getPackageTitle()),
                sanitize(booking.getCustomerName()),
                sanitize(booking.getEmail()),
                sanitize(booking.getPhone()),
                sanitize(booking.getTravelDate()),
                booking.getGuests(),
                sanitize(booking.getStatus()),
                sanitize(booking.getCreatedAt())
            );

            appendRowSafely(file, BOOKINGS_HEADER, csvRow);

            return booking;
        } catch (IOException e) {
            throw new RuntimeException("Error writing to bookings.csv", e);
        } finally {
            bookLock.writeLock().unlock();
        }
    }

    public List<CallbackRequest> getAllCallbacks() {
        callLock.readLock().lock();
        try {
            Path file = dataDirectory.resolve("callbacks.csv");
            List<CallbackRequest> list = new ArrayList<>();
            if (!Files.exists(file)) return list;

            List<String> lines = Files.readAllLines(file, StandardCharsets.UTF_8);
            for (int i = 1; i < lines.size(); i++) {
                String line = lines.get(i).trim();
                if (line.isEmpty()) continue;
                String[] parts = parseCsvLine(line);
                if (parts.length >= 7) {
                    list.add(new CallbackRequest(
                        parts[0],
                        parts[1],
                        parts[2],
                        parts[3],
                        parts[4],
                        parts[5],
                        parts[6]
                    ));
                }
            }
            return list;
        } catch (IOException e) {
            throw new RuntimeException("Error reading callbacks.csv", e);
        } finally {
            callLock.readLock().unlock();
        }
    }

    public CallbackRequest addCallback(CallbackRequest req) {
        callLock.writeLock().lock();
        try {
            Path file = dataDirectory.resolve("callbacks.csv");
            List<String> existing = Files.exists(file) ? Files.readAllLines(file, StandardCharsets.UTF_8) : new ArrayList<>();

            int maxId = 2000;
            Pattern p = Pattern.compile("CB-(\\d+)");
            for (int i = 1; i < existing.size(); i++) {
                String line = existing.get(i).trim();
                if (line.isEmpty()) continue;
                String[] parts = parseCsvLine(line);
                if (parts.length > 0) {
                    Matcher m = p.matcher(parts[0]);
                    if (m.find()) {
                        try {
                            int num = Integer.parseInt(m.group(1));
                            if (num > maxId) maxId = num;
                        } catch (NumberFormatException ignored) {}
                    }
                }
            }

            String id = "CB-" + (maxId + 1);
            req.setId(id);

            if (req.getCreatedAt() == null || req.getCreatedAt().isBlank()) {
                req.setCreatedAt(LocalDateTime.now().format(ISO_FORMATTER));
            }

            String csvRow = String.format(Locale.US, "%s,%s,%s,%s,%s,%s,%s%n",
                sanitize(req.getId()),
                sanitize(req.getName()),
                sanitize(req.getPhone()),
                sanitize(req.getDestination()),
                sanitize(req.getPreferredDate()),
                sanitize(req.getNotes()),
                sanitize(req.getCreatedAt())
            );

            appendRowSafely(file, CALLBACKS_HEADER, csvRow);

            return req;
        } catch (IOException e) {
            throw new RuntimeException("Error writing to callbacks.csv", e);
        } finally {
            callLock.writeLock().unlock();
        }
    }

    private void writeLinesAtomically(Path file, List<String> lines) throws IOException {
        Path tmp = file.resolveSibling(file.getFileName() + ".tmp");
        Files.write(tmp, lines, StandardCharsets.UTF_8, StandardOpenOption.CREATE, StandardOpenOption.TRUNCATE_EXISTING, StandardOpenOption.SYNC);
        try {
            Files.move(tmp, file, StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE);
        } catch (AtomicMoveNotSupportedException e) {
            Files.move(tmp, file, StandardCopyOption.REPLACE_EXISTING);
        }
    }

    private void appendRowSafely(Path file, String header, String csvRow) throws IOException {
        if (!Files.exists(file) || Files.size(file) == 0) {
            Files.writeString(file, header + System.lineSeparator(), StandardCharsets.UTF_8, StandardOpenOption.CREATE, StandardOpenOption.SYNC);
        } else {
            byte[] bytes = Files.readAllBytes(file);
            if (bytes.length > 0 && bytes[bytes.length - 1] != '\n') {
                Files.writeString(file, System.lineSeparator(), StandardCharsets.UTF_8, StandardOpenOption.APPEND, StandardOpenOption.SYNC);
            }
        }
        Files.writeString(file, csvRow, StandardCharsets.UTF_8, StandardOpenOption.CREATE, StandardOpenOption.APPEND, StandardOpenOption.SYNC);
    }

    public boolean updateBookingStatus(String bookingId, String newStatus) {
        bookLock.writeLock().lock();
        try {
            Path file = dataDirectory.resolve("bookings.csv");
            if (!Files.exists(file)) return false;

            List<String> lines = Files.readAllLines(file, StandardCharsets.UTF_8);
            List<String> updated = new ArrayList<>();
            updated.add(BOOKINGS_HEADER);

            boolean found = false;
            for (int i = 1; i < lines.size(); i++) {
                String line = lines.get(i).trim();
                if (line.isEmpty()) continue;
                String[] parts = parseCsvLine(line);
                if (parts.length >= 10 && parts[0].equalsIgnoreCase(bookingId)) {
                    found = true;
                    updated.add(String.format(Locale.US, "%s,%s,%s,%s,%s,%s,%s,%d,%s,%s",
                        sanitize(parts[0]),
                        sanitize(parts[1]),
                        sanitize(parts[2]),
                        sanitize(parts[3]),
                        sanitize(parts[4]),
                        sanitize(parts[5]),
                        sanitize(parts[6]),
                        parseInt(parts[7], 1),
                        sanitize(newStatus),
                        sanitize(parts[9])
                    ));
                } else {
                    updated.add(line);
                }
            }

            if (found) {
                writeLinesAtomically(file, updated);
            }
            return found;
        } catch (IOException e) {
            throw new RuntimeException("Error updating bookings.csv", e);
        } finally {
            bookLock.writeLock().unlock();
        }
    }

    public boolean deleteBooking(String bookingId) {
        return deleteById(dataDirectory.resolve("bookings.csv"), BOOKINGS_HEADER, bookingId, bookLock);
    }

    public boolean deletePackage(String packageId) {
        return deleteById(dataDirectory.resolve("packages.csv"), PACKAGES_HEADER, packageId, pkgLock);
    }

    public boolean deleteCallback(String callbackId) {
        return deleteById(dataDirectory.resolve("callbacks.csv"), CALLBACKS_HEADER, callbackId, callLock);
    }

    private boolean deleteById(Path file, String header, String targetId, ReentrantReadWriteLock lock) {
        lock.writeLock().lock();
        try {
            if (!Files.exists(file)) return false;
            List<String> lines = Files.readAllLines(file, StandardCharsets.UTF_8);
            List<String> updated = new ArrayList<>();
            updated.add(header);

            boolean removed = false;
            for (int i = 1; i < lines.size(); i++) {
                String line = lines.get(i).trim();
                if (line.isEmpty()) continue;
                String[] parts = parseCsvLine(line);
                if (parts.length > 0 && parts[0].equalsIgnoreCase(targetId)) {
                    removed = true;
                } else {
                    updated.add(line);
                }
            }

            if (removed) {
                writeLinesAtomically(file, updated);
            }
            return removed;
        } catch (IOException e) {
            throw new RuntimeException("Error deleting record from " + file.getFileName(), e);
        } finally {
            lock.writeLock().unlock();
        }
    }

    private String[] parseCsvLine(String line) {
        List<String> tokens = new ArrayList<>();
        StringBuilder sb = new StringBuilder();
        boolean inQuotes = false;
        for (int i = 0; i < line.length(); i++) {
            char c = line.charAt(i);
            if (c == '\"') {
                inQuotes = !inQuotes;
            } else if (c == ',' && !inQuotes) {
                tokens.add(sb.toString().trim());
                sb.setLength(0);
            } else {
                sb.append(c);
            }
        }
        tokens.add(sb.toString().trim());
        return tokens.toArray(new String[0]);
    }

    private String sanitize(String val) {
        if (val == null) return "";
        val = val.trim();
        if (val.contains(",") || val.contains("\"") || val.contains("\n")) {
            return "\"" + val.replace("\"", "\"\"") + "\"";
        }
        return val;
    }

    private double parseDouble(String str, double defaultVal) {
        try {
            return Double.parseDouble(str.replace(",", "").replace("$", "").replace("৳", "").trim());
        } catch (Exception e) {
            return defaultVal;
        }
    }

    private int parseInt(String str, int defaultVal) {
        try {
            return Integer.parseInt(str.trim());
        } catch (Exception e) {
            return defaultVal;
        }
    }
}
