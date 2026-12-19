package net.elevationsoftware.bootcamp.backend;

import java.math.BigDecimal;
import java.util.List;

/** Each line carries what the UI cart shows, so the UI can use the saved cart as it is. */
public record CartResponse(List<Item> items) {

	public record Item(Long productId, String name, BigDecimal price, String imageUrl, int stock, int quantity) {
	}

	static CartResponse from(Cart cart) {
		return new CartResponse(cart.getItems().stream()
				.map(item -> {
					Product product = item.getProduct();
					return new Item(product.getId(), product.getName(), product.getPrice(), product.getImageUrl(),
							product.getStock(), item.getQuantity());
				})
				.toList());
	}

}
