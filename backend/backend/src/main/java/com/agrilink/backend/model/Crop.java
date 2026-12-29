package com.agrilink.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "crops")
public class Crop {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String category;
    private Double price;
    private String unit;
    private Integer stock;
    private String location;
    private String description;
    private String farmerName;
    private Double rating;
    private Integer sales;

    // Getters
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getCategory() { return category; }
    public Double getPrice() { return price; }
    public String getUnit() { return unit; }
    public Integer getStock() { return stock; }
    public String getLocation() { return location; }
    public String getDescription() { return description; }
    public String getFarmerName() { return farmerName; }
    public Double getRating() { return rating; }
    public Integer getSales() { return sales; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setCategory(String category) { this.category = category; }
    public void setPrice(Double price) { this.price = price; }
    public void setUnit(String unit) { this.unit = unit; }
    public void setStock(Integer stock) { this.stock = stock; }
    public void setLocation(String location) { this.location = location; }
    public void setDescription(String description) { this.description = description; }
    public void setFarmerName(String farmerName) { this.farmerName = farmerName; }
    public void setRating(Double rating) { this.rating = rating; }
    public void setSales(Integer sales) { this.sales = sales; }
}