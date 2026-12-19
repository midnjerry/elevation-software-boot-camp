package net.elevationsoftware.bootcamp.backend.seed;

import net.elevationsoftware.bootcamp.backend.repository.ProductRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class ProductSeederTests {

	@Autowired
	private ProductSeeder productSeeder;

	@Autowired
	private ProductRepository productRepository;

	@Test
	void seedsTheTenProductsFromProductsJson() {
		assertThat(productRepository.count()).isEqualTo(10);
	}

	@Test
	void runningAgainDoesNotDuplicateProducts() {
		productSeeder.run();

		assertThat(productRepository.count()).isEqualTo(10);
	}

}
