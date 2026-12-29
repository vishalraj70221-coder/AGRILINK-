package com.agrilink.backend.repository;

import com.agrilink.backend.model.Crop;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CropRepository extends JpaRepository<Crop, Long> {
    List<Crop> findByLocation(String location);
    List<Crop> findByCategory(String category);
    List<Crop> findByFarmerName(String farmerName);
}