package com.agrimitra.entities;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "users")
@Data @NoArgsConstructor @AllArgsConstructor
public class ApplicationUser {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Login credentials
    @Column(unique = true, nullable = false)
    private String accountId;

    private String email;

    @Column(nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    // Common/Farmer/Admin fields
    @Column(length = 50)
    private String firstName;

    @Column(length = 50)
    private String lastName;

    @Column(length = 12)
    private String aadharNumber;

    @Column(length = 100)
    private String address;

    @Column(length = 10)
    private String contactNumber;

    // Vendor specific fields
    private String companyName;
    private String ownerName;
    
    // Rating fields
    @Column(columnDefinition = "double default 0.0")
    private Double rating = 0.0;
    
    @Column(columnDefinition = "int default 0")
    private Integer ratingCount = 0;
}
