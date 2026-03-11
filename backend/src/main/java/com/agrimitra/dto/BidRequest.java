package com.agrimitra.dto;

import lombok.Data;

@Data
public class BidRequest {
    private Long productId;
    private Double amount;
    private String vendorLocation;
    private Double distanceFromFarmer;
}
