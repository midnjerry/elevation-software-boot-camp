package net.elevationsoftware.bootcamp.backend.dto;

import java.math.BigDecimal;
import java.util.List;

import net.elevationsoftware.bootcamp.backend.entity.StoreOrder;

/** The order JSON the UI reads: shipping details, total, and one entry per line. */
public record OrderResponse(
		Long id,
		String customerName,
		String email,
		String address,
		BigDecimal total,
		List<Item> items) {

	public record Item(Long productId, String productName, int quantity, BigDecimal price, BigDecimal lineTotal) {
	}

	public static OrderResponse from(StoreOrder order) {
		List<Item> items = order.getItems().stream()
				.map(item -> new Item(
						item.getProduct().getId(),
						item.getProduct().getName(),
						item.getQuantity(),
						item.getPrice(),
						item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity()))))
				.toList();
		return new OrderResponse(
				order.getId(), order.getCustomerName(), order.getEmail(), order.getAddress(), order.getTotal(), items);
	}

}
