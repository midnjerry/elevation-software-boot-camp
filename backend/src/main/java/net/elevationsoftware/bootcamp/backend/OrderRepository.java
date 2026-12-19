package net.elevationsoftware.bootcamp.backend;

import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<StoreOrder, Long> {
}
