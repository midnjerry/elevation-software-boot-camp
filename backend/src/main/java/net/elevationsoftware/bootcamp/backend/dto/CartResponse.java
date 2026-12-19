package net.elevationsoftware.bootcamp.backend.dto;

import java.math.BigDecimal;
import java.util.List;

import net.elevationsoftware.bootcamp.backend.entity.Cart;
import net.elevationsoftware.bootcamp.backend.entity.Product;

/** Each line carries what the UI cart shows, so the UI can use the saved cart as it is. */
public record CartResponse(List<Item> items) {

	public record Item(Long productId, String name, BigDecimal price, String imageUrl, int stock, int quantity) {
	}

	public static CartResponse from(Cart cart) {
		return new CartResponse(cart.getItems().stream()
				.map(item -> {
					Product product = item.getProduct();
					return new Item(product.getId(), product.getName(), product.getPrice(), product.getImageUrl(),
							product.getStock(), item.getQuantity());
				})
				.toList());
	}

}
