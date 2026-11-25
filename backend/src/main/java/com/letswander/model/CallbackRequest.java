package com.letswander.model;

public class CallbackRequest {
    private String id;
    private String name;
    private String phone;
    private String destination;
    private String preferredDate;
    private String notes;
    private String createdAt;

    public CallbackRequest() {}

    public CallbackRequest(String id, String name, String phone, String destination, String preferredDate, String notes, String createdAt) {
        this.id = id;
        this.name = name;
        this.phone = phone;
        this.destination = destination;
        this.preferredDate = preferredDate;
        this.notes = notes;
        this.createdAt = createdAt;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getDestination() {
        return destination;
    }

    public void setDestination(String destination) {
        this.destination = destination;
    }

    public String getPreferredDate() {
        return preferredDate;
    }

    public void setPreferredDate(String preferredDate) {
        this.preferredDate = preferredDate;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public String getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(String createdAt) {
        this.createdAt = createdAt;
    }
}
