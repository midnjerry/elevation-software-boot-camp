package net.elevationsoftware.bootcamp.backend.repository;

import net.elevationsoftware.bootcamp.backend.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {

	/** One bulk delete. Clearing afterwards keeps any cart already loaded from showing the old line. */
	@Modifying(flushAutomatically = true, clearAutomatically = true)
	@Query("delete from CartItem item where item.product.id = :productId")
	void deleteByProductId(Long productId);

}
