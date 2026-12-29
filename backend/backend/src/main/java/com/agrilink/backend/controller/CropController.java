package com.agrilink.backend.controller;

import com.agrilink.backend.model.Crop;
import com.agrilink.backend.service.CropService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/crops")
@CrossOrigin(origins = "*")
public class CropController {

    @Autowired
    private CropService cropService;

    // GET all crops
    @GetMapping
    public List<Crop> getAllCrops() {
        return cropService.getAllCrops();
    }

    // GET crop by id
    @GetMapping("/{id}")
    public ResponseEntity<Crop> getCropById(@PathVariable Long id) {
        return cropService.getCropById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST add new crop
    @PostMapping
    public Crop addCrop(@RequestBody Crop crop) {
        return cropService.addCrop(crop);
    }

    // PUT update crop
    @PutMapping("/{id}")
    public Crop updateCrop(@PathVariable Long id, @RequestBody Crop crop) {
        return cropService.updateCrop(id, crop);
    }

    // DELETE crop
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCrop(@PathVariable Long id) {
        cropService.deleteCrop(id);
        return ResponseEntity.ok().build();
    }

    // GET by location
    @GetMapping("/location/{location}")
    public List<Crop> getCropsByLocation(@PathVariable String location) {
        return cropService.getCropsByLocation(location);
    }

    // GET by category
    @GetMapping("/category/{category}")
    public List<Crop> getCropsByCategory(@PathVariable String category) {
        return cropService.getCropsByCategory(category);
    }

    // GET by farmer
    @GetMapping("/farmer/{farmerName}")
    public List<Crop> getCropsByFarmer(@PathVariable String farmerName) {
        return cropService.getCropsByFarmer(farmerName);
    }
}