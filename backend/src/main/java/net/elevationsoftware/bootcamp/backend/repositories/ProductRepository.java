package net.elevationsoftware.bootcamp.backend.repositories;

import net.elevationsoftware.bootcamp.backend.models.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {

}
