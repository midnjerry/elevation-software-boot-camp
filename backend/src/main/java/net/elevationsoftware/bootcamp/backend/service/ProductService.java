package net.elevationsoftware.bootcamp.backend.service;

import java.math.BigDecimal;
import java.util.List;

import net.elevationsoftware.bootcamp.backend.dto.ProductRequest;
import net.elevationsoftware.bootcamp.backend.entity.Product;
import net.elevationsoftware.bootcamp.backend.exception.InvalidProductException;
import net.elevationsoftware.bootcamp.backend.exception.ProductNotFoundException;
import net.elevationsoftware.bootcamp.backend.repository.CartItemRepository;
import net.elevationsoftware.bootcamp.backend.repository.OrderItemRepository;
import net.elevationsoftware.bootcamp.backend.repository.ProductRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProductService {

	private static final BigDecimal MAX_STOCK = BigDecimal.valueOf(Integer.MAX_VALUE);

	private final ProductRepository productRepository;
	private final OrderItemRepository orderItemRepository;
	private final CartItemRepository cartItemRepository;

	public ProductService(ProductRepository productRepository, OrderItemRepository orderItemRepository,
			CartItemRepository cartItemRepository) {
		this.productRepository = productRepository;
		this.orderItemRepository = orderItemRepository;
		this.cartItemRepository = cartItemRepository;
	}

	public List<Product> findAll() {
		return productRepository.findAll(Sort.by("id"));
	}

	public Product findById(Long id) {
		return productRepository.findById(id)
				.orElseThrow(() -> new ProductNotFoundException(id));
	}

	public Product create(ProductRequest request) {
		validate(request);
		Product product = new Product();
		copyFields(request, product);
		return productRepository.save(product);
	}

	public Product update(Long id, ProductRequest request) {
		validate(request);
		Product product = findById(id);
		copyFields(request, product);
		return productRepository.save(product);
	}

	/** Delete is idempotent: an id that is already gone is still a success. */
	@Transactional
	public void delete(Long id) {
		if (!productRepository.existsById(id)) {
			return;
		}
		if (orderItemRepository.existsByProductId(id)) {
			throw new InvalidProductException("This product is on an order, so it cannot be deleted.");
		}
		// A saved cart is not a record of a sale like an order, so the product just leaves those carts.
		cartItemRepository.deleteByProductId(id);
		productRepository.deleteById(id);
	}

	private static void validate(ProductRequest request) {
		if (request.name() == null || request.name().isBlank()) {
			throw new InvalidProductException("Name is required.");
		}
		if (request.price() == null || request.price().signum() < 0) {
			throw new InvalidProductException("Price must be zero or more.");
		}
		if (!isValidStock(request.stock())) {
			throw new InvalidProductException("Stock must be a whole number, zero or more.");
		}
	}

	private static boolean isValidStock(BigDecimal stock) {
		return stock != null
				&& stock.signum() >= 0
				&& stock.stripTrailingZeros().scale() <= 0
				&& stock.compareTo(MAX_STOCK) <= 0;
	}

	private static void copyFields(ProductRequest request, Product product) {
		product.setName(request.name().trim());
		product.setDescription(textOrEmpty(request.description()));
		product.setPrice(request.price());
		product.setStock(request.stock().intValueExact());
		product.setImageUrl(textOrEmpty(request.imageUrl()));
	}

	private static String textOrEmpty(String value) {
		return value == null ? "" : value.trim();
	}

}
