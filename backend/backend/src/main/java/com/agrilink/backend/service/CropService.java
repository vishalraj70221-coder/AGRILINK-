package com.agrilink.backend.service;

import com.agrilink.backend.model.Crop;
import com.agrilink.backend.repository.CropRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class CropService {

    @Autowired
    private CropRepository cropRepository;

    // Get all crops
    public List<Crop> getAllCrops() {
        return cropRepository.findAll();
    }

    // Get crop by id
    public Optional<Crop> getCropById(Long id) {
        return cropRepository.findById(id);
    }

    // Add new crop
    public Crop addCrop(Crop crop) {
        return cropRepository.save(crop);
    }

    // Update crop
    public Crop updateCrop(Long id, Crop updatedCrop) {
        Crop existing = cropRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Crop not found"));
        existing.setName(updatedCrop.getName());
        existing.setPrice(updatedCrop.getPrice());
        existing.setStock(updatedCrop.getStock());
        existing.setCategory(updatedCrop.getCategory());
        existing.setLocation(updatedCrop.getLocation());
        existing.setDescription(updatedCrop.getDescription());
        return cropRepository.save(existing);
    }
    // Delete crop
    public void deleteCrop(Long id) {
        cropRepository.deleteById(id);
    }

    // Get by location
    public List<Crop> getCropsByLocation(String location) {
        return cropRepository.findByLocation(location);
    }

    // Get by category
    public List<Crop> getCropsByCategory(String category) {
        return cropRepository.findByCategory(category);
    }

    // Get by farmer
    public List<Crop> getCropsByFarmer(String farmerName) {
        return cropRepository.findByFarmerName(farmerName);
    }
}