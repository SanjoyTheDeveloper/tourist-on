package com.letswander.model;

public class AdminUser {
    private String userId;
    private String role;
    private String createdAt;

    public AdminUser() {}

    public AdminUser(String userId, String role, String createdAt) {
        this.userId = userId;
        this.role = role;
        this.createdAt = createdAt;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(String createdAt) {
        this.createdAt = createdAt;
    }
}
