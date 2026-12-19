package net.elevationsoftware.bootcamp.backend.service;

import java.math.BigDecimal;
import java.util.List;

import net.elevationsoftware.bootcamp.backend.dto.OrderLine;
import net.elevationsoftware.bootcamp.backend.dto.PlaceOrderRequest;
import net.elevationsoftware.bootcamp.backend.entity.OrderItem;
import net.elevationsoftware.bootcamp.backend.entity.Product;
import net.elevationsoftware.bootcamp.backend.entity.StoreOrder;
import net.elevationsoftware.bootcamp.backend.exception.InvalidOrderException;
import net.elevationsoftware.bootcamp.backend.exception.OrderNotFoundException;
import net.elevationsoftware.bootcamp.backend.repository.OrderRepository;
import net.elevationsoftware.bootcamp.backend.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderService {

	private final OrderRepository orderRepository;
	private final ProductRepository productRepository;

	public OrderService(OrderRepository orderRepository, ProductRepository productRepository) {
		this.orderRepository = orderRepository;
		this.productRepository = productRepository;
	}

	/** Places the order in one transaction, so a rejected line leaves every stock count unchanged. */
	@Transactional
	public StoreOrder placeOrder(PlaceOrderRequest request) {
		requireText(request.customerName(), "Name is required.");
		requireText(request.email(), "Email is required.");
		requireText(request.address(), "Address is required.");
		if (request.items() == null || request.items().isEmpty()) {
			throw new InvalidOrderException("The cart is empty.");
		}

		StoreOrder order = new StoreOrder();
		order.setCustomerName(request.customerName().trim());
		order.setEmail(request.email().trim());
		order.setAddress(request.address().trim());
		for (OrderLine line : request.items()) {
			order.addItem(takeFromStock(line));
		}
		order.setTotal(totalOf(order.getItems()));

		return orderRepository.save(order);
	}

	@Transactional(readOnly = true)
	public StoreOrder findById(Long id) {
		return orderRepository.findById(id)
				.orElseThrow(() -> new OrderNotFoundException(id));
	}

	private OrderItem takeFromStock(OrderLine line) {
		if (line == null || line.productId() == null) {
			throw new InvalidOrderException("Each item needs a product.");
		}
		Product product = productRepository.findById(line.productId())
				.orElseThrow(() -> new InvalidOrderException("Product " + line.productId() + " was not found."));

		int quantity = line.quantity() == null ? 0 : line.quantity();
		if (quantity < 1) {
			throw new InvalidOrderException("Quantity for " + product.getName() + " must be at least 1.");
		}
		if (quantity > product.getStock()) {
			throw new InvalidOrderException("Only " + product.getStock() + " " + product.getName() + " left in stock.");
		}

		// The product is a managed entity, so the new stock is written when the transaction commits.
		product.setStock(product.getStock() - quantity);
		return new OrderItem(product, quantity, product.getPrice());
	}

	private static BigDecimal totalOf(List<OrderItem> items) {
		return items.stream()
				.map(item -> item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
				.reduce(BigDecimal.ZERO, BigDecimal::add);
	}

	private static void requireText(String value, String message) {
		if (value == null || value.isBlank()) {
			throw new InvalidOrderException(message);
		}
	}

}
