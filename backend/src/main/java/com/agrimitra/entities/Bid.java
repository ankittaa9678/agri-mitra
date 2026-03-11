package com.agrimitra.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "bids")
@Data @NoArgsConstructor @AllArgsConstructor
public class Bid {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @ManyToOne
    @JoinColumn(name = "vendor_id", nullable = false)
    private ApplicationUser vendor;

    @Column(nullable = false)
    private Double amount;

    private String vendorLocation;
    private Double distanceFromFarmer; // Could be computed or provided

    @Enumerated(EnumType.STRING)
    private BidStatus status = BidStatus.PENDING;
}
