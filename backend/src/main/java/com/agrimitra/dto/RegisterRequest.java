package com.agrimitra.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class RegisterRequest {
    @NotBlank
    private String userType; // FARMER, ADMIN, VENDOR
    
    @Email(message = "Invalid email format")
    private String email;
    
    @NotBlank
    @Pattern(regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&#])[A-Za-z\\d@$!%*?&#]{6,30}$", message = "Password must be 6-30 characters, and include at least 1 uppercase, 1 lowercase, 1 digit, and 1 special character")
    private String password;
    
    @Size(max = 50, message = "First Name cannot exceed 50 characters")
    private String firstName;
    
    @Size(max = 50, message = "Last Name cannot exceed 50 characters")
    private String lastName;
    
    @Pattern(regexp = "^\\d{12}$", message = "Aadhar Number must be exactly 12 digits")
    private String aadharNumber;
    
    @Size(max = 100, message = "Address cannot exceed 100 characters")
    private String address;
    
    @Pattern(regexp = "^\\d{10}$", message = "Contact Number must be exactly 10 digits")
    private String contactNumber;
    
    // Vendor specific
    private String companyName;
    private String ownerName;
}
