package com.agrimitra.repositories;

import com.agrimitra.entities.ApplicationUser;
import com.agrimitra.entities.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<ApplicationUser, Long> {
    Optional<ApplicationUser> findByAccountId(String accountId);
    Optional<ApplicationUser> findByEmail(String email);
    List<ApplicationUser> findByRole(Role role);
}
