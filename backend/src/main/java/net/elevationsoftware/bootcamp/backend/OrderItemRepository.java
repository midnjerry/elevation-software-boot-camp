package net.elevationsoftware.bootcamp.backend;

import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

	boolean existsByProductId(Long productId);

}
