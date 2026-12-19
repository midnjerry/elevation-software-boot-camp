package net.elevationsoftware.bootcamp.backend.repository;

import net.elevationsoftware.bootcamp.backend.entity.StoreOrder;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<StoreOrder, Long> {
}
