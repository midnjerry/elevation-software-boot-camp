package net.elevationsoftware.bootcamp.backend.repository;

import java.util.Optional;

import net.elevationsoftware.bootcamp.backend.entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CartRepository extends JpaRepository<Cart, Long> {

	Optional<Cart> findByUserId(Long userId);

}
