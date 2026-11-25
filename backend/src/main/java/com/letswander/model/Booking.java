package com.letswander.model;

public class Booking {
    private String bookingId;
    private String packageId;
    private String packageTitle;
    private String customerName;
    private String email;
    private String phone;
    private String travelDate;
    private Integer guests;
    private String status;
    private String createdAt;

    public Booking() {}

    public Booking(String bookingId, String packageId, String packageTitle, String customerName, String email, String phone, String travelDate, Integer guests, String status, String createdAt) {
        this.bookingId = bookingId;
        this.packageId = packageId;
        this.packageTitle = packageTitle;
        this.customerName = customerName;
        this.email = email;
        this.phone = phone;
        this.travelDate = travelDate;
        this.guests = guests;
        this.status = status;
        this.createdAt = createdAt;
    }

    public String getBookingId() {
        return bookingId;
    }

    public void setBookingId(String bookingId) {
        this.bookingId = bookingId;
    }

    public String getPackageId() {
        return packageId;
    }

    public void setPackageId(String packageId) {
        this.packageId = packageId;
    }

    public String getPackageTitle() {
        return packageTitle;
    }

    public void setPackageTitle(String packageTitle) {
        this.packageTitle = packageTitle;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getTravelDate() {
        return travelDate;
    }

    public void setTravelDate(String travelDate) {
        this.travelDate = travelDate;
    }

    public Integer getGuests() {
        return guests;
    }

    public void setGuests(Integer guests) {
        this.guests = guests;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(String createdAt) {
        this.createdAt = createdAt;
    }
}
