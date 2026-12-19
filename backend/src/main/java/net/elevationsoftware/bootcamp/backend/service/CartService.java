package net.elevationsoftware.bootcamp.backend.service;

import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

import net.elevationsoftware.bootcamp.backend.dto.CartLine;
import net.elevationsoftware.bootcamp.backend.entity.AppUser;
import net.elevationsoftware.bootcamp.backend.entity.Cart;
import net.elevationsoftware.bootcamp.backend.entity.CartItem;
import net.elevationsoftware.bootcamp.backend.entity.Product;
import net.elevationsoftware.bootcamp.backend.exception.InvalidCartException;
import net.elevationsoftware.bootcamp.backend.repository.CartRepository;
import net.elevationsoftware.bootcamp.backend.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CartService {

	private final CartRepository cartRepository;
	private final ProductRepository productRepository;

	public CartService(CartRepository cartRepository, ProductRepository productRepository) {
		this.cartRepository = cartRepository;
		this.productRepository = productRepository;
	}

	@Transactional
	public Cart getCart(AppUser user) {
		return cartRepository.findByUserId(user.getId())
				.orElseGet(() -> cartRepository.save(new Cart(user)));
	}

	/** The saved cart becomes exactly these items. If any line is invalid, nothing changes. */
	@Transactional
	public Cart replaceCart(AppUser user, List<CartLine> lines) {
		rejectRepeatedProducts(lines);
		List<CartItem> items = lines.stream().map(this::toItem).toList();

		Cart cart = getCart(user);
		cart.clearItems();
		items.forEach(cart::addItem);
		return cartRepository.save(cart);
	}

	/**
	 * Folds the guest cart into the saved cart on login. Quantities for the same product add up, then
	 * stop at stock. Lines for products that are gone or sold out are dropped rather than rejected.
	 */
	@Transactional
	public Cart mergeCart(AppUser user, List<CartLine> guestLines) {
		Cart cart = getCart(user);
		Map<Long, Integer> quantities = new LinkedHashMap<>();
		cart.getItems().forEach(item -> quantities.merge(item.getProduct().getId(), item.getQuantity(), Integer::sum));
		guestLines.stream()
				.filter(line -> line.productId() != null && line.quantity() != null && line.quantity() > 0)
				.forEach(line -> quantities.merge(line.productId(), line.quantity(), Integer::sum));

		cart.clearItems();
		quantities.forEach((productId, quantity) -> productRepository.findById(productId)
				.filter(product -> product.getStock() > 0)
				.ifPresent(product -> cart.addItem(new CartItem(product, Math.min(quantity, product.getStock())))));
		return cartRepository.save(cart);
	}

	@Transactional
	public void clearCart(AppUser user) {
		cartRepository.findByUserId(user.getId()).ifPresent(cart -> {
			cart.clearItems();
			cartRepository.save(cart);
		});
	}

	private CartItem toItem(CartLine line) {
		if (line.quantity() == null || line.quantity() < 1) {
			throw new InvalidCartException("Quantity must be at least 1.");
		}
		Product product = findProduct(line.productId())
				.orElseThrow(() -> new InvalidCartException("Product " + line.productId() + " does not exist."));
		if (line.quantity() > product.getStock()) {
			throw new InvalidCartException("Only " + product.getStock() + " " + product.getName() + " left in stock.");
		}
		return new CartItem(product, line.quantity());
	}

	private Optional<Product> findProduct(Long productId) {
		return productId == null ? Optional.empty() : productRepository.findById(productId);
	}

	private static void rejectRepeatedProducts(List<CartLine> lines) {
		Set<Long> seen = new HashSet<>();
		for (CartLine line : lines) {
			if (!seen.add(line.productId())) {
				throw new InvalidCartException("Product " + line.productId() + " is in the cart twice.");
			}
		}
	}

}
