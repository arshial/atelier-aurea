package com.portfolio.atelieraurea.content;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

public interface GalleryImageRepository extends JpaRepository<GalleryImage, Long> {

  List<GalleryImage> findByActiveTrueOrderBySortOrderAscIdAsc();

  List<GalleryImage> findAllByOrderBySortOrderAscIdAsc();

  @Transactional
  @Modifying
  @Query("delete from GalleryImage image where image.group.id = :groupId")
  void deleteByGroupId(@Param("groupId") Long groupId);
}
