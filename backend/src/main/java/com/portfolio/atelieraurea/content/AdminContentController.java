package com.portfolio.atelieraurea.content;

import com.portfolio.atelieraurea.inquiry.Inquiry;
import com.portfolio.atelieraurea.inquiry.InquiryRepository;
import com.portfolio.atelieraurea.upload.UploadResponse;
import com.portfolio.atelieraurea.upload.UploadService;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/admin")
public class AdminContentController {

  private final SiteSettingRepository settings;
  private final HeroSlideRepository slides;
  private final AtelierServiceRepository services;
  private final GalleryGroupRepository galleryGroups;
  private final GalleryImageRepository gallery;
  private final InquiryRepository inquiries;
  private final UploadService uploads;

  public AdminContentController(
      SiteSettingRepository settings,
      HeroSlideRepository slides,
      AtelierServiceRepository services,
      GalleryGroupRepository galleryGroups,
      GalleryImageRepository gallery,
      InquiryRepository inquiries,
      UploadService uploads) {
    this.settings = settings;
    this.slides = slides;
    this.services = services;
    this.galleryGroups = galleryGroups;
    this.gallery = gallery;
    this.inquiries = inquiries;
    this.uploads = uploads;
  }

  @GetMapping("/settings")
  public SiteSetting getSettings() {
    return settings.findById(1L).orElseThrow(() -> notFound("settings"));
  }

  @PutMapping("/settings")
  public SiteSetting updateSettings(@RequestBody SiteSetting body) {
    body.setId(1L);
    return settings.save(body);
  }

  @GetMapping("/slides")
  public List<HeroSlide> getSlides() {
    return slides.findAllByOrderBySortOrderAscIdAsc();
  }

  @PostMapping("/slides")
  @ResponseStatus(HttpStatus.CREATED)
  public HeroSlide createSlide(@RequestBody HeroSlide body) {
    body.setId(null);
    return slides.save(body);
  }

  @PutMapping("/slides/{id}")
  public HeroSlide updateSlide(@PathVariable Long id, @RequestBody HeroSlide body) {
    slides.findById(id).orElseThrow(() -> notFound("slide"));
    body.setId(id);
    return slides.save(body);
  }

  @DeleteMapping("/slides/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void deleteSlide(@PathVariable Long id) {
    slides.deleteById(id);
  }

  @GetMapping("/services")
  public List<AtelierService> getServices() {
    return services.findAllByOrderBySortOrderAscIdAsc();
  }

  @PostMapping("/services")
  @ResponseStatus(HttpStatus.CREATED)
  public AtelierService createService(@RequestBody AtelierService body) {
    body.setId(null);
    return services.save(body);
  }

  @PutMapping("/services/{id}")
  public AtelierService updateService(@PathVariable Long id, @RequestBody AtelierService body) {
    services.findById(id).orElseThrow(() -> notFound("service"));
    body.setId(id);
    return services.save(body);
  }

  @DeleteMapping("/services/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void deleteService(@PathVariable Long id) {
    services.deleteById(id);
  }

  @GetMapping("/gallery-groups")
  public List<GalleryGroup> getGalleryGroups() {
    return galleryGroups.findAllByOrderBySortOrderAscIdAsc();
  }

  @PostMapping("/gallery-groups")
  @ResponseStatus(HttpStatus.CREATED)
  public GalleryGroup createGalleryGroup(@RequestBody GalleryGroup body) {
    body.setId(null);
    return galleryGroups.save(body);
  }

  @PutMapping("/gallery-groups/{id}")
  public GalleryGroup updateGalleryGroup(@PathVariable Long id, @RequestBody GalleryGroup body) {
    galleryGroups.findById(id).orElseThrow(() -> notFound("gallery group"));
    body.setId(id);
    return galleryGroups.save(body);
  }

  @DeleteMapping("/gallery-groups/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void deleteGalleryGroup(@PathVariable Long id) {
    galleryGroups.findById(id).orElseThrow(() -> notFound("gallery group"));
    gallery.deleteByGroupId(id);
    galleryGroups.deleteById(id);
  }

  @GetMapping("/gallery")
  public List<GalleryImage> getGallery() {
    return gallery.findAllByOrderBySortOrderAscIdAsc();
  }

  @PostMapping("/gallery")
  @ResponseStatus(HttpStatus.CREATED)
  public GalleryImage createGalleryImage(@RequestBody GalleryImage body) {
    body.setId(null);
    attachGalleryGroup(body);
    return gallery.save(body);
  }

  @PutMapping("/gallery/{id}")
  public GalleryImage updateGalleryImage(@PathVariable Long id, @RequestBody GalleryImage body) {
    var existing = gallery.findById(id).orElseThrow(() -> notFound("gallery image"));
    body.setId(id);
    body.setCreatedAt(existing.getCreatedAt());
    attachGalleryGroup(body);
    return gallery.save(body);
  }

  @DeleteMapping("/gallery/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void deleteGalleryImage(@PathVariable Long id) {
    gallery.deleteById(id);
  }

  @GetMapping("/inquiries")
  public List<Inquiry> getInquiries() {
    return inquiries.findAllByOrderByCreatedAtDesc();
  }

  @PatchMapping("/inquiries/{id}/status")
  public Inquiry updateInquiryStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
    var inquiry = inquiries.findById(id).orElseThrow(() -> notFound("inquiry"));
    inquiry.setStatus(body.getOrDefault("status", "NEW"));
    return inquiries.save(inquiry);
  }

  @DeleteMapping("/inquiries/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void deleteInquiry(@PathVariable Long id) {
    inquiries.deleteById(id);
  }

  @PostMapping(value = "/uploads/images", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
  @ResponseStatus(HttpStatus.CREATED)
  public UploadResponse uploadImage(@RequestParam("file") MultipartFile file) {
    return uploads.storeImage(file);
  }

  private ResponseStatusException notFound(String resource) {
    return new ResponseStatusException(HttpStatus.NOT_FOUND, "Unable to find " + resource + ".");
  }

  private void attachGalleryGroup(GalleryImage image) {
    if (image.getGroup() == null || image.getGroup().getId() == null) {
      image.setGroup(null);
      return;
    }

    var group = galleryGroups
        .findById(image.getGroup().getId())
        .orElseThrow(() -> notFound("gallery group"));
    image.setGroup(group);
  }
}
