package net.elevationsoftware.bootcamp.backend;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class ProductServiceTests {

	private ProductRepository productRepository;
	private ProductService productService;

	@BeforeEach
	void setUp() {
		productRepository = mock(ProductRepository.class);
		productService = new ProductService(productRepository);
	}

	@Test
	void returnsEveryProductFromTheRepository() {
		List<Product> products = List.of(product(1L, "Canvas Tote"), product(2L, "Desk Lamp"));
		when(productRepository.findAll()).thenReturn(products);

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

	private static Product product(Long id, String name) {
		Product product = new Product(name, "", new BigDecimal("10.00"), 5, "");
		product.setId(id);
		return product;
	}

}
