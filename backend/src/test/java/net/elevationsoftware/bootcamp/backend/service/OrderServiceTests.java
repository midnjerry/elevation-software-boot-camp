package net.elevationsoftware.bootcamp.backend.service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import net.elevationsoftware.bootcamp.backend.dto.OrderLine;
import net.elevationsoftware.bootcamp.backend.dto.PlaceOrderRequest;
import net.elevationsoftware.bootcamp.backend.entity.Product;
import net.elevationsoftware.bootcamp.backend.entity.StoreOrder;
import net.elevationsoftware.bootcamp.backend.exception.InvalidOrderException;
import net.elevationsoftware.bootcamp.backend.exception.OrderNotFoundException;
import net.elevationsoftware.bootcamp.backend.repository.OrderRepository;
import net.elevationsoftware.bootcamp.backend.repository.ProductRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class OrderServiceTests {

	private OrderRepository orderRepository;
	private ProductRepository productRepository;
	private OrderService orderService;

	private Product tote;
	private Product mug;

	@BeforeEach
	void setUp() {
		orderRepository = mock(OrderRepository.class);
		productRepository = mock(ProductRepository.class);
		orderService = new OrderService(orderRepository, productRepository);

		tote = product(1L, "Canvas Tote", "24.00", 18);
		mug = product(4L, "Ceramic Mug", "16.00", 25);
		when(productRepository.findById(1L)).thenReturn(Optional.of(tote));
		when(productRepository.findById(4L)).thenReturn(Optional.of(mug));
		when(orderRepository.save(any(StoreOrder.class))).thenAnswer(call -> call.getArgument(0));
	}

	@Test
	void rejectsOrderWithBlankName() {
		assertRejected(new PlaceOrderRequest(" ", "alex@example.com", "14 Market Street", oneTote()));
	}

	@Test
	void rejectsOrderWithBlankEmail() {
		assertRejected(new PlaceOrderRequest("Alex Rivera", "", "14 Market Street", oneTote()));
	}

	@Test
	void rejectsOrderWithBlankAddress() {
		assertRejected(new PlaceOrderRequest("Alex Rivera", "alex@example.com", null, oneTote()));
	}

	@Test
	void rejectsOrderWithAnEmptyCart() {
		assertRejected(new PlaceOrderRequest("Alex Rivera", "alex@example.com", "14 Market Street", List.of()));
	}

	@Test
	void rejectsOrderWhenProductIsMissing() {
		when(productRepository.findById(999L)).thenReturn(Optional.empty());

		assertRejected(order(new OrderLine(999L, 1)));
	}

	@Test
	void rejectsOrderWhenQuantityExceedsStock() {
		assertRejected(order(new OrderLine(1L, 19)));
	}

	@Test
	void rejectsOrderWhenQuantityIsBelowOne() {
		assertRejected(order(new OrderLine(1L, 0)));
	}

	@Test
	void savesLinePricesAndTotalAndReducesStock() {
		StoreOrder saved = orderService.placeOrder(order(new OrderLine(1L, 1), new OrderLine(4L, 2)));

		assertThat(saved.getCustomerName()).isEqualTo("Alex Rivera");
		assertThat(saved.getItems()).hasSize(2);
		assertThat(saved.getItems().get(0).getPrice()).isEqualByComparingTo("24.00");
		assertThat(saved.getItems().get(1).getPrice()).isEqualByComparingTo("16.00");
		assertThat(saved.getItems().get(1).getQuantity()).isEqualTo(2);
		assertThat(saved.getTotal()).isEqualByComparingTo("56.00");
		assertThat(tote.getStock()).isEqualTo(17);
		assertThat(mug.getStock()).isEqualTo(23);
	}

	@Test
	void returnsOrderById() {
		StoreOrder order = new StoreOrder();
		when(orderRepository.findById(7L)).thenReturn(Optional.of(order));

		assertThat(orderService.findById(7L)).isSameAs(order);
	}

	@Test
	void throwsOrderNotFoundWhenIdIsMissing() {
		when(orderRepository.findById(999L)).thenReturn(Optional.empty());

		assertThatThrownBy(() -> orderService.findById(999L))
				.isInstanceOf(OrderNotFoundException.class);
	}

	private void assertRejected(PlaceOrderRequest request) {
		assertThatThrownBy(() -> orderService.placeOrder(request))
				.isInstanceOf(InvalidOrderException.class);
		verify(orderRepository, never()).save(any());
	}

	private static PlaceOrderRequest order(OrderLine... lines) {
		return new PlaceOrderRequest("Alex Rivera", "alex@example.com", "14 Market Street", List.of(lines));
	}

	private static List<OrderLine> oneTote() {
		return List.of(new OrderLine(1L, 1));
	}

	private static Product product(Long id, String name, String price, int stock) {
		Product product = new Product(name, "", new BigDecimal(price), stock, "");
		product.setId(id);
		return product;
	}

}
