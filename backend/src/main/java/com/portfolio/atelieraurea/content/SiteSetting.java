package com.portfolio.atelieraurea.content;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "site_setting")
public class SiteSetting {

  @Id
  private Long id;

  @Column(nullable = false)
  private String atelierName;

  @Column(nullable = false)
  private String tagline;

  @Column(nullable = false, columnDefinition = "text")
  private String description;

  private String address;

  private String email;

  private String phone;

  private String instagramUrl;

  private String bookingUrl;

  @Column(nullable = false)
  private Instant updatedAt;

  @PrePersist
  @PreUpdate
  void touch() {
    updatedAt = Instant.now();
  }

  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getAtelierName() {
    return atelierName;
  }

  public void setAtelierName(String atelierName) {
    this.atelierName = atelierName;
  }

  public String getTagline() {
    return tagline;
  }

  public void setTagline(String tagline) {
    this.tagline = tagline;
  }

  public String getDescription() {
    return description;
  }

  public void setDescription(String description) {
    this.description = description;
  }

  public String getAddress() {
    return address;
  }

  public void setAddress(String address) {
    this.address = address;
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

  public String getInstagramUrl() {
    return instagramUrl;
  }

  public void setInstagramUrl(String instagramUrl) {
    this.instagramUrl = instagramUrl;
  }

  public String getBookingUrl() {
    return bookingUrl;
  }

  public void setBookingUrl(String bookingUrl) {
    this.bookingUrl = bookingUrl;
  }

  public Instant getUpdatedAt() {
    return updatedAt;
  }

  public void setUpdatedAt(Instant updatedAt) {
    this.updatedAt = updatedAt;
  }
}
