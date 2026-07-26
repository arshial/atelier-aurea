package com.portfolio.atelieraurea.content;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AtelierServiceRepository extends JpaRepository<AtelierService, Long> {

  List<AtelierService> findByActiveTrueOrderBySortOrderAscIdAsc();

  List<AtelierService> findAllByOrderBySortOrderAscIdAsc();
}
