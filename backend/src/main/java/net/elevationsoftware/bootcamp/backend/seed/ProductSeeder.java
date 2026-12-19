package net.elevationsoftware.bootcamp.backend.seed;

import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Arrays;
import java.util.List;

import net.elevationsoftware.bootcamp.backend.entity.Product;
import net.elevationsoftware.bootcamp.backend.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import tools.jackson.databind.ObjectMapper;

/**
 * Loads products.json into an empty product table on startup.
 * The backend usually runs from the backend folder, so the file is one level up.
 */
@Component
public class ProductSeeder implements CommandLineRunner {

	private static final List<Path> SEED_FILES = List.of(Path.of("../products.json"), Path.of("products.json"));

	private final ProductRepository productRepository;
	private final ObjectMapper objectMapper;

	public ProductSeeder(ProductRepository productRepository, ObjectMapper objectMapper) {
		this.productRepository = productRepository;
		this.objectMapper = objectMapper;
	}

	@Override
	public void run(String... args) {
		if (productRepository.count() > 0) {
			return;
		}
		productRepository.saveAll(readSeedProducts());
	}

	private List<Product> readSeedProducts() {
		Path seedFile = SEED_FILES.stream()
				.filter(Files::exists)
				.findFirst()
				.orElseThrow(() -> new IllegalStateException("Could not find products.json"));

		SeedProduct[] rows = objectMapper.readValue(seedFile.toFile(), SeedProduct[].class);
		return Arrays.stream(rows).map(SeedProduct::toProduct).toList();
	}

	record SeedProduct(Long id, String name, String description, BigDecimal price, int stock, String imageUrl) {

		Product toProduct() {
			return new Product(name, description, price, stock, imageUrl);
		}

	}

}
