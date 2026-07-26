package com.portfolio.atelieraurea.content;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GalleryGroupRepository extends JpaRepository<GalleryGroup, Long> {

  List<GalleryGroup> findByActiveTrueOrderBySortOrderAscIdAsc();

  List<GalleryGroup> findAllByOrderBySortOrderAscIdAsc();
}
