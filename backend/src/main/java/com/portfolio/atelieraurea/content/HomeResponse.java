package com.portfolio.atelieraurea.content;

import java.util.List;

public record HomeResponse(
    SiteSetting settings,
    List<HeroSlide> slides,
    List<AtelierService> services,
    List<GalleryGroup> galleryGroups,
    List<GalleryImage> gallery) {
}
