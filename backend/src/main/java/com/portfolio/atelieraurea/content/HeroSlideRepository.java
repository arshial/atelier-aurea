package com.portfolio.atelieraurea.content;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HeroSlideRepository extends JpaRepository<HeroSlide, Long> {

  List<HeroSlide> findByActiveTrueOrderBySortOrderAscIdAsc();

  List<HeroSlide> findAllByOrderBySortOrderAscIdAsc();
}
