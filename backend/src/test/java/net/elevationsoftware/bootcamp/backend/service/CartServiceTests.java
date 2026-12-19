package net.elevationsoftware.bootcamp.backend.service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import net.elevationsoftware.bootcamp.backend.dto.CartLine;
import net.elevationsoftware.bootcamp.backend.entity.AppUser;
import net.elevationsoftware.bootcamp.backend.entity.Cart;
import net.elevationsoftware.bootcamp.backend.entity.Product;
import net.elevationsoftware.bootcamp.backend.entity.Role;
import net.elevationsoftware.bootcamp.backend.exception.InvalidCartException;
import net.elevationsoftware.bootcamp.backend.repository.CartRepository;
import net.elevationsoftware.bootcamp.backend.repository.ProductRepository;
import org.assertj.core.groups.Tuple;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.assertj.core.api.Assertions.tuple;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class CartServiceTests {

	private CartRepository cartRepository;
	private ProductRepository productRepository;
	private CartService cartService;
	private AppUser shopper;
	private Cart savedCart;

	@BeforeEach
	void setUp() {
		cartRepository = mock(CartRepository.class);
		productRepository = mock(ProductRepository.class);
		cartService = new CartService(cartRepository, productRepository);

		shopper = new AppUser("alex@example.com", "hash", Role.SHOPPER);
		shopper.setId(2L);
		savedCart = new Cart(shopper);
		when(cartRepository.findByUserId(2L)).thenReturn(Optional.of(savedCart));
		when(cartRepository.save(any(Cart.class))).thenAnswer(call -> call.getArgument(0));

		stock(product(1L, "Canvas Tote", 18));
		stock(product(4L, "Ceramic Mug", 25));
		stock(product(9L, "Sold Out Lamp", 0));
		when(productRepository.findById(999L)).thenReturn(Optional.empty());
	}

	@Test
	void getCartCreatesAnEmptyCartTheFirstTime() {
		when(cartRepository.findByUserId(2L)).thenReturn(Optional.empty());

		Cart cart = cartService.getCart(shopper);

		assertThat(cart.getUser()).isSameAs(shopper);
		assertThat(cart.getItems()).isEmpty();
		verify(cartRepository).save(cart);
	}

	@Test
	void getCartReturnsTheSavedCart() {
		assertThat(cartService.getCart(shopper)).isSameAs(savedCart);
	}

	@Test
	void replaceCartSavesExactlyTheGivenItems() {
		cartService.replaceCart(shopper, List.of(line(4L, 3)));

		Cart cart = cartService.replaceCart(shopper, List.of(line(1L, 2), line(4L, 1)));

		assertThat(quantities(cart)).containsExactly(tuple(1L, 2), tuple(4L, 1));
		verify(cartRepository, times(2)).save(savedCart);
	}

	@Test
	void replacingWithTheSameItemsTwiceLeavesTheSameCart() {
		cartService.replaceCart(shopper, List.of(line(1L, 2)));
		Cart cart = cartService.replaceCart(shopper, List.of(line(1L, 2)));

		assertThat(quantities(cart)).containsExactly(tuple(1L, 2));
	}

	@Test
	void replaceCartRejectsAQuantityBelowOne() {
		assertThatThrownBy(() -> cartService.replaceCart(shopper, List.of(line(1L, 0))))
				.isInstanceOf(InvalidCartException.class)
				.hasMessage("Quantity must be at least 1.");
	}

	@Test
	void replaceCartRejectsAQuantityAboveStock() {
		assertThatThrownBy(() -> cartService.replaceCart(shopper, List.of(line(1L, 19))))
				.isInstanceOf(InvalidCartException.class)
				.hasMessage("Only 18 Canvas Tote left in stock.");
	}

	@Test
	void replaceCartRejectsAnUnknownProduct() {
		assertThatThrownBy(() -> cartService.replaceCart(shopper, List.of(line(999L, 1))))
				.isInstanceOf(InvalidCartException.class)
				.hasMessage("Product 999 does not exist.");
	}

	@Test
	void replaceCartRejectsTheSameProductTwice() {
		assertThatThrownBy(() -> cartService.replaceCart(shopper, List.of(line(1L, 1), line(1L, 2))))
				.isInstanceOf(InvalidCartException.class)
				.hasMessage("Product 1 is in the cart twice.");
	}

	@Test
	void aRejectedReplaceLeavesTheSavedCartAlone() {
		cartService.replaceCart(shopper, List.of(line(4L, 3)));

		assertThatThrownBy(() -> cartService.replaceCart(shopper, List.of(line(1L, 1), line(999L, 1))))
				.isInstanceOf(InvalidCartException.class);
		assertThat(quantities(savedCart)).containsExactly(tuple(4L, 3));
	}

	@Test
	void mergeKeepsTheSavedItemsAndAddsTheGuestItems() {
		cartService.replaceCart(shopper, List.of(line(1L, 2)));

		Cart cart = cartService.mergeCart(shopper, List.of(line(4L, 1)));

		assertThat(quantities(cart)).containsExactly(tuple(1L, 2), tuple(4L, 1));
	}

	@Test
	void mergeAddsQuantitiesForTheSameProductThenCapsAtStock() {
		cartService.replaceCart(shopper, List.of(line(1L, 10)));

		Cart cart = cartService.mergeCart(shopper, List.of(line(1L, 12)));

		assertThat(quantities(cart)).containsExactly(tuple(1L, 18));
	}

	@Test
	void mergeDropsProductsThatAreGoneOrSoldOut() {
		Cart cart = cartService.mergeCart(shopper, List.of(line(999L, 1), line(9L, 1), line(4L, 2)));

		assertThat(quantities(cart)).containsExactly(tuple(4L, 2));
	}

	@Test
	void clearCartEmptiesTheSavedCart() {
		cartService.replaceCart(shopper, List.of(line(1L, 2)));

		cartService.clearCart(shopper);

		assertThat(savedCart.getItems()).isEmpty();
	}

	private void stock(Product product) {
		when(productRepository.findById(product.getId())).thenReturn(Optional.of(product));
	}

	private static Product product(Long id, String name, int stock) {
		Product product = new Product(name, "", new BigDecimal("10.00"), stock, "");
		product.setId(id);
		return product;
	}

	private static CartLine line(Long productId, Integer quantity) {
		return new CartLine(productId, quantity);
	}

	private static List<Tuple> quantities(Cart cart) {
		return cart.getItems().stream()
				.map(item -> tuple(item.getProduct().getId(), item.getQuantity()))
				.toList();
	}

}
