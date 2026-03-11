package com.agrimitra.dto;

import lombok.Data;

@Data
public class ProductRequest {
    private String name;
    private String qualityGrade;
    private Double quantity;
    private Double minimumPrice;
    private String location;
}
