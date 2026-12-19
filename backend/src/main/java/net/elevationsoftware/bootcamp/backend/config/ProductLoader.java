package net.elevationsoftware.bootcamp.backend.config;

import net.elevationsoftware.bootcamp.backend.models.Product;
import net.elevationsoftware.bootcamp.backend.repositories.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

import java.io.File;
import java.util.List;

@Component
public class ProductLoader implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final ObjectMapper objectMapper;

    public ProductLoader(ProductRepository productRepository, ObjectMapper objectMapper) {
        this.productRepository = productRepository;
        this.objectMapper = objectMapper;
    }

    @Override
    public void run(String... args) throws Exception {

        if (productRepository.count() > 0) {
            return;
        }

        File file = new File("../products.json");


        List<Product> productList = objectMapper.readValue(
                file,
                new TypeReference<List<Product>>() {}
        );

        productList.forEach(product -> {
            System.out.println("ID: " + product.getId());
            product.setId(null);
        });

        productRepository.saveAll(productList);

    }
}
