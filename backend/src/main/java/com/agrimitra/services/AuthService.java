package com.agrimitra.services;

import com.agrimitra.dto.AuthResponse;
import com.agrimitra.dto.LoginRequest;
import com.agrimitra.dto.RegisterRequest;
import com.agrimitra.entities.ApplicationUser;
import com.agrimitra.entities.Role;
import com.agrimitra.repositories.UserRepository;
import com.agrimitra.security.CustomUserDetails;
import com.agrimitra.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthResponse register(RegisterRequest request) {
        // Password validation
        if (request.getPassword() == null || !request.getPassword().matches("^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=!]).{6,30}$")) {
            throw new RuntimeException("Password must be 6-30 characters, with at least 1 uppercase, 1 lowercase, 1 digit, and 1 special character");
        }

        Role role = Role.valueOf("ROLE_" + request.getUserType().toUpperCase());
        
        // Email validation
        if (request.getEmail() != null && !request.getEmail().isEmpty()) {
            if (role == Role.ROLE_FARMER && !request.getEmail().endsWith("@gmail.com")) {
                throw new RuntimeException("Farmer email must end with @gmail.com");
            } else if (role == Role.ROLE_ADMIN && !request.getEmail().endsWith("@agrimitra.com")) {
                throw new RuntimeException("Admin email must end with @agrimitra.com");
            }
            if (userRepository.findByEmail(request.getEmail()).isPresent()) {
                throw new RuntimeException("Email already exists");
            }
        } else if (role == Role.ROLE_ADMIN || role == Role.ROLE_VENDOR) {
            throw new RuntimeException("Email is required for Admin and Vendor");
        }

        // Contact length
        if (request.getContactNumber() == null || !request.getContactNumber().matches("^\\d{10}$")) {
            throw new RuntimeException("Contact Number must be exactly 10 digits");
        }

        ApplicationUser user = new ApplicationUser();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(role);

        String prefix = "";
        if (role == Role.ROLE_VENDOR) {
            prefix = "VND-";
            user.setCompanyName(request.getCompanyName());
            user.setOwnerName(request.getOwnerName());
            user.setAddress(request.getAddress());
            user.setContactNumber(request.getContactNumber());
        } else {
            if (role == Role.ROLE_FARMER) prefix = "FMR-";
            else prefix = "ADM-";
            
            if (request.getAadharNumber() == null || !request.getAadharNumber().matches("^\\d{12}$")) {
                throw new RuntimeException("Aadhar Number must be exactly 12 digits");
            }
            
            user.setFirstName(request.getFirstName());
            user.setLastName(request.getLastName());
            user.setAadharNumber(request.getAadharNumber());
            user.setAddress(request.getAddress());
            user.setContactNumber(request.getContactNumber());
        }

        String accountId = prefix + (int)(Math.random() * 9000 + 1000) + "-" + System.currentTimeMillis() % 1000;
        user.setAccountId(accountId);

        userRepository.save(user);

        CustomUserDetails userDetails = new CustomUserDetails(user);
        String token = jwtService.generateToken(userDetails);
        
        return new AuthResponse(token, user.getRole().name(), "Registration Successful", user.getAccountId());
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getAccountId(), request.getPassword())
        );

        ApplicationUser user = userRepository.findByAccountId(request.getAccountId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        CustomUserDetails userDetails = new CustomUserDetails(user);
        String token = jwtService.generateToken(userDetails);

        return new AuthResponse(token, user.getRole().name(), "Login Successful", user.getAccountId());
    }
}
