package net.elevationsoftware.bootcamp.backend.repository;

import java.util.Optional;

import net.elevationsoftware.bootcamp.backend.entity.AppUser;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<AppUser, Long> {

	Optional<AppUser> findByEmail(String email);

}
