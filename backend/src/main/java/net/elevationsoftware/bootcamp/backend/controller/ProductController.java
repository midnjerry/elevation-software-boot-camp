package net.elevationsoftware.bootcamp.backend.controller;

import net.elevationsoftware.bootcamp.backend.exception.ProductNotFoundException;
import net.elevationsoftware.bootcamp.backend.model.Product;
import net.elevationsoftware.bootcamp.backend.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
@RequestMapping("/api")
@RestController
public class ProductController {
//localhost:8080/api/products

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping("/products")
    public ResponseEntity<List<Product>> getProducts() {
        return ResponseEntity.ok(productService.getProducts());
    }

    @GetMapping("/products/{id}")
    public ResponseEntity<Product> getProduct(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(productService.getProduct(id));

        } catch (ProductNotFoundException e) {
            return ResponseEntity.notFound().build();
        }
    }

}
