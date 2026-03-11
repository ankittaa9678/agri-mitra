package com.agrimitra.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "products")
@Data @NoArgsConstructor @AllArgsConstructor
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "farmer_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "password"})
    private ApplicationUser farmer;

    private String name;
    private String qualityGrade;
    private Double quantity; // in kg, quintals etc.
    private Double minimumPrice; // Set by farmer, hidden to vendor
    private Double marketPrice; // Reference price

    @Enumerated(EnumType.STRING)
    private ProductStatus status = ProductStatus.PENDING;

    // Location of the farmer for distance computation
    private String location;
}
