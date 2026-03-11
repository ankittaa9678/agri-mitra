package com.agrimitra.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "orders")
@Data @NoArgsConstructor @AllArgsConstructor
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "bid_id", nullable = false)
    private Bid winningBid;

    // Vendor Payment Status
    private String paymentStatus; // PENDING, COMPLETED

    // Delivery Status
    private String deliveryStatus; // PENDING, PICKUP, TRANSIT, DELIVERED

    // Financials
    private Double amountPaidByVendor;
    private Double deliveryCharges;
    private Double commission; // 2% 
    private Double finalAmountToFarmer;

    // Delivery tracking
    private String currentLocation;
    private String estimatedDeliveryTime;
    
    // Feedback tracking
    private Boolean isRated = false;
}
