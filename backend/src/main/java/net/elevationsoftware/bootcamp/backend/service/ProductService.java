package net.elevationsoftware.bootcamp.backend.service;

import net.elevationsoftware.bootcamp.backend.exception.ProductNotFoundException;
import net.elevationsoftware.bootcamp.backend.model.Product;
import net.elevationsoftware.bootcamp.backend.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {

        this.productRepository = productRepository;
    }

    public List<Product> getProducts() {
        return productRepository.findAll();
    }

    public Product getProduct(Long id) {
        return productRepository.findById(id).orElseThrow(() -> new ProductNotFoundException("Product Not found"));
    }

}
