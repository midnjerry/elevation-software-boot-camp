package net.elevationsoftware.bootcamp.backend.service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.stream.Stream;

import net.elevationsoftware.bootcamp.backend.dto.ProductRequest;
import net.elevationsoftware.bootcamp.backend.entity.Product;
import net.elevationsoftware.bootcamp.backend.exception.InvalidProductException;
import net.elevationsoftware.bootcamp.backend.exception.ProductNotFoundException;
import net.elevationsoftware.bootcamp.backend.repository.CartItemRepository;
import net.elevationsoftware.bootcamp.backend.repository.OrderItemRepository;
import net.elevationsoftware.bootcamp.backend.repository.ProductRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.MethodSource;
import org.springframework.data.domain.Sort;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatCode;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class ProductServiceTests {

	private ProductRepository productRepository;
	private OrderItemRepository orderItemRepository;
	private CartItemRepository cartItemRepository;
	private ProductService productService;

	@BeforeEach
	void setUp() {
		productRepository = mock(ProductRepository.class);
		orderItemRepository = mock(OrderItemRepository.class);
		cartItemRepository = mock(CartItemRepository.class);
		productService = new ProductService(productRepository, orderItemRepository, cartItemRepository);
		when(productRepository.save(any(Product.class))).thenAnswer(call -> call.getArgument(0));
	}

	@Test
	void returnsEveryProductInIdOrder() {
		// Postgres returns rows in no fixed order, so the list must ask for one.
		List<Product> products = List.of(product(1L, "Canvas Tote"), product(2L, "Desk Lamp"));
		when(productRepository.findAll(Sort.by("id"))).thenReturn(products);

		assertThat(productService.findAll()).isEqualTo(products);
	}

	@Test
	void returnsOneProductById() {
		Product tote = product(1L, "Canvas Tote");
		when(productRepository.findById(1L)).thenReturn(Optional.of(tote));

		assertThat(productService.findById(1L)).isSameAs(tote);
	}

	@Test
	void throwsProductNotFoundWhenIdIsMissing() {
		when(productRepository.findById(999L)).thenReturn(Optional.empty());

		assertThatThrownBy(() -> productService.findById(999L))
				.isInstanceOf(ProductNotFoundException.class);
	}

	@Test
	void createSavesANewProduct() {
		Product created = productService.create(request("Rain Jacket", "39.50", "4"));

		assertThat(created.getId()).isNull();
		assertThat(created.getName()).isEqualTo("Rain Jacket");
		assertThat(created.getPrice()).isEqualByComparingTo("39.50");
		assertThat(created.getStock()).isEqualTo(4);
		verify(productRepository).save(created);
	}

	@Test
	void createAllowsAnEmptyDescriptionAndImage() {
		Product created = productService.create(new ProductRequest("Rain Jacket", null, new BigDecimal("1"), new BigDecimal("0"), ""));

		assertThat(created.getDescription()).isEmpty();
		assertThat(created.getImageUrl()).isEmpty();
	}

	@ParameterizedTest
	@MethodSource("invalidRequests")
	void createRejectsAnInvalidProduct(ProductRequest request) {
		assertThatThrownBy(() -> productService.create(request))
				.isInstanceOf(InvalidProductException.class);
		verify(productRepository, never()).save(any());
	}

	@ParameterizedTest
	@MethodSource("invalidRequests")
	void updateRejectsAnInvalidProduct(ProductRequest request) {
		when(productRepository.findById(1L)).thenReturn(Optional.of(product(1L, "Canvas Tote")));

		assertThatThrownBy(() -> productService.update(1L, request))
				.isInstanceOf(InvalidProductException.class);
		verify(productRepository, never()).save(any());
	}

	static Stream<ProductRequest> invalidRequests() {
		return Stream.of(
				request(" ", "24.00", "18"),
				request("Canvas Tote", "-1", "18"),
				request("Canvas Tote", null, "18"),
				request("Canvas Tote", "24.00", "2.5"),
				request("Canvas Tote", "24.00", "-1"),
				request("Canvas Tote", "24.00", null));
	}

	@Test
	void updateChangesTheExistingProduct() {
		Product tote = product(1L, "Canvas Tote");
		when(productRepository.findById(1L)).thenReturn(Optional.of(tote));

		Product updated = productService.update(1L, request("Canvas Tote XL", "30.00", "9"));

		assertThat(updated).isSameAs(tote);
		assertThat(updated.getId()).isEqualTo(1L);
		assertThat(updated.getName()).isEqualTo("Canvas Tote XL");
		assertThat(updated.getPrice()).isEqualByComparingTo("30.00");
		assertThat(updated.getStock()).isEqualTo(9);
	}

	@Test
	void updateThrowsProductNotFoundWhenIdIsMissing() {
		when(productRepository.findById(999L)).thenReturn(Optional.empty());

		assertThatThrownBy(() -> productService.update(999L, request("Canvas Tote", "24.00", "18")))
				.isInstanceOf(ProductNotFoundException.class);
	}

	@Test
	void deleteRemovesTheProduct() {
		when(productRepository.existsById(1L)).thenReturn(true);

		productService.delete(1L);

		verify(productRepository).deleteById(1L);
	}

	@Test
	void deleteAlsoTakesTheProductOutOfSavedCarts() {
		when(productRepository.existsById(1L)).thenReturn(true);

		productService.delete(1L);

		verify(cartItemRepository).deleteByProductId(1L);
	}

	@Test
	void deleteOfAMissingIdDoesNotThrow() {
		when(productRepository.existsById(999L)).thenReturn(false);

		assertThatCode(() -> productService.delete(999L)).doesNotThrowAnyException();
		verify(productRepository, never()).deleteById(any());
	}

	@Test
	void deleteRejectsAProductThatIsOnAnOrder() {
		when(productRepository.existsById(1L)).thenReturn(true);
		when(orderItemRepository.existsByProductId(1L)).thenReturn(true);

		assertThatThrownBy(() -> productService.delete(1L))
				.isInstanceOf(InvalidProductException.class);
		verify(productRepository, never()).deleteById(any());
	}

	private static ProductRequest request(String name, String price, String stock) {
		return new ProductRequest(
				name,
				"A product",
				price == null ? null : new BigDecimal(price),
				stock == null ? null : new BigDecimal(stock),
				"products/item.jpg");
	}

	private static Product product(Long id, String name) {
		Product product = new Product(name, "", new BigDecimal("10.00"), 5, "");
		product.setId(id);
		return product;
	}

}
