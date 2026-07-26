package com.portfolio.atelieraurea.content;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "hero_slide")
public class HeroSlide {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String eyebrow;

  @Column(nullable = false)
  private String title;

  @Column(nullable = false, columnDefinition = "text")
  private String body;

  @Column(nullable = false)
  private String imageUrl;

  private String ctaLabel;

  private String ctaUrl;

  @Column(nullable = false)
  private Integer sortOrder = 0;

  @Column(nullable = false)
  private Boolean active = true;

  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getEyebrow() {
    return eyebrow;
  }

  public void setEyebrow(String eyebrow) {
    this.eyebrow = eyebrow;
  }

  public String getTitle() {
    return title;
  }

  public void setTitle(String title) {
    this.title = title;
  }

  public String getBody() {
    return body;
  }

  public void setBody(String body) {
    this.body = body;
  }

  public String getImageUrl() {
    return imageUrl;
  }

  public void setImageUrl(String imageUrl) {
    this.imageUrl = imageUrl;
  }

  public String getCtaLabel() {
    return ctaLabel;
  }

  public void setCtaLabel(String ctaLabel) {
    this.ctaLabel = ctaLabel;
  }

  public String getCtaUrl() {
    return ctaUrl;
  }

  public void setCtaUrl(String ctaUrl) {
    this.ctaUrl = ctaUrl;
  }

  public Integer getSortOrder() {
    return sortOrder;
  }

  public void setSortOrder(Integer sortOrder) {
    this.sortOrder = sortOrder;
  }

  public Boolean getActive() {
    return active;
  }

  public void setActive(Boolean active) {
    this.active = active;
  }
}
