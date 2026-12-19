package net.elevationsoftware.bootcamp.backend.repository;

import net.elevationsoftware.bootcamp.backend.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
}
