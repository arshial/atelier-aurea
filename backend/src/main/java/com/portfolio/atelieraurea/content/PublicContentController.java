package com.portfolio.atelieraurea.content;

import com.portfolio.atelieraurea.inquiry.Inquiry;
import com.portfolio.atelieraurea.inquiry.InquiryRepository;
import com.portfolio.atelieraurea.inquiry.InquiryRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/public")
public class PublicContentController {

  private final SiteSettingRepository settings;
  private final HeroSlideRepository slides;
  private final AtelierServiceRepository services;
  private final GalleryGroupRepository galleryGroups;
  private final GalleryImageRepository gallery;
  private final InquiryRepository inquiries;

  public PublicContentController(
      SiteSettingRepository settings,
      HeroSlideRepository slides,
      AtelierServiceRepository services,
      GalleryGroupRepository galleryGroups,
      GalleryImageRepository gallery,
      InquiryRepository inquiries) {
    this.settings = settings;
    this.slides = slides;
    this.services = services;
    this.galleryGroups = galleryGroups;
    this.gallery = gallery;
    this.inquiries = inquiries;
  }

  @GetMapping("/home")
  public HomeResponse home() {
    return new HomeResponse(
        settings.findById(1L).orElseThrow(),
        slides.findByActiveTrueOrderBySortOrderAscIdAsc(),
        services.findByActiveTrueOrderBySortOrderAscIdAsc(),
        galleryGroups.findByActiveTrueOrderBySortOrderAscIdAsc(),
        gallery.findByActiveTrueOrderBySortOrderAscIdAsc());
  }

  @PostMapping("/inquiries")
  @ResponseStatus(HttpStatus.CREATED)
  public Inquiry createInquiry(@Valid @RequestBody InquiryRequest request) {
    var inquiry = new Inquiry();
    inquiry.setName(request.name());
    inquiry.setEmail(request.email());
    inquiry.setPhone(request.phone());
    inquiry.setMessage(request.message());
    inquiry.setStatus("NEW");
    return inquiries.save(inquiry);
  }
}
