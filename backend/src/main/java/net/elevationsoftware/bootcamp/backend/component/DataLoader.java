package net.elevationsoftware.bootcamp.backend.component;

import net.elevationsoftware.bootcamp.backend.model.Product;
import net.elevationsoftware.bootcamp.backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Component;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.io.InputStream;
import java.util.List;

@Component
public class DataLoader implements CommandLineRunner {
    private final ObjectMapper objectMapper;
    private final Resource file;
    private final ProductRepository productRepository;

    public DataLoader(ProductRepository productRepository, ObjectMapper objectMapper, @Value("classpath:products.json") Resource file) {
        this.objectMapper = objectMapper;
        this.file = file;
        this.productRepository = productRepository;
    }

    @Override
    public void run(String... args) throws IOException {
        if (productRepository.count() > 0) return;

        try (InputStream in = file.getInputStream()) {
            List<Product> products = objectMapper.readValue(in, new TypeReference<List<Product>>() {
            });
            productRepository.saveAll(products);
            System.out.println("loaded" + products.size() + " products");
        }

    }
}
