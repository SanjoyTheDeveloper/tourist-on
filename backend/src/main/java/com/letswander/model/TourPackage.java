package com.letswander.model;

public class TourPackage {
    private String id;
    private String title;
    private String category; // "International" or "Domestic"
    private String duration; // e.g., "5N / 6D"
    private Double price;    // e.g., 75000.00
    private Double rating;   // e.g., 4.9
    private String location; // e.g., "Maldives", "Cox's Bazar"
    private String imageUrl; // URL to image

    public TourPackage() {}

    public TourPackage(String id, String title, String category, String duration, Double price, Double rating, String location, String imageUrl) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.duration = duration;
        this.price = price;
        this.rating = rating;
        this.location = location;
        this.imageUrl = imageUrl;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getDuration() {
        return duration;
    }

    public void setDuration(String duration) {
        this.duration = duration;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public Double getRating() {
        return rating;
    }

    public void setRating(Double rating) {
        this.rating = rating;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }
}
