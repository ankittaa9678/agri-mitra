package com.agrimitra.config;

import com.agrimitra.entities.ApplicationUser;
import com.agrimitra.entities.Role;
import com.agrimitra.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
@RequiredArgsConstructor
@Slf4j
public class DatabaseSeeder {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Bean
    public CommandLineRunner initDatabase() {
        return args -> {
            String adminAccountId = "ADM-9896-717";
            
            if (userRepository.findByAccountId(adminAccountId).isEmpty()) {
                log.info("Creating default Admin user: {}", adminAccountId);
                ApplicationUser admin = new ApplicationUser();
                admin.setAccountId(adminAccountId);
                admin.setPassword(passwordEncoder.encode("Ankit12@"));
                admin.setRole(Role.ROLE_ADMIN);
                admin.setEmail("admin@agrimitra.com");
                admin.setFirstName("System");
                admin.setLastName("Admin");
                admin.setContactNumber("9999999999");
                admin.setAadharNumber("000000000000");
                admin.setAddress("System Registry");
                
                userRepository.save(admin);
                log.info("Admin user successfully created.");
            } else {
                log.info("Admin user {} already exists.", adminAccountId);
            }
        };
    }
}
