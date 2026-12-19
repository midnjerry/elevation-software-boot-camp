package net.elevationsoftware.bootcamp.backend.controller;

import java.net.URI;
import java.util.List;

import net.elevationsoftware.bootcamp.backend.dto.ErrorResponse;
import net.elevationsoftware.bootcamp.backend.dto.ProductRequest;
import net.elevationsoftware.bootcamp.backend.entity.Product;
import net.elevationsoftware.bootcamp.backend.exception.InvalidProductException;
import net.elevationsoftware.bootcamp.backend.exception.ProductNotFoundException;
import net.elevationsoftware.bootcamp.backend.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/products")
public class ProductController {

	private final ProductService productService;

	public ProductController(ProductService productService) {
		this.productService = productService;
	}

	@GetMapping
	public ResponseEntity<List<Product>> findAll() {
		return ResponseEntity.ok(productService.findAll());
	}

	@GetMapping("/{id}")
	public ResponseEntity<Product> findById(@PathVariable Long id) {
		try {
			return ResponseEntity.ok(productService.findById(id));
		} catch (ProductNotFoundException e) {
			return ResponseEntity.notFound().build();
		}
	}

	@PostMapping
	public ResponseEntity<?> create(@RequestBody ProductRequest request) {
		try {
			Product product = productService.create(request);
			return ResponseEntity.created(URI.create("/api/products/" + product.getId())).body(product);
		} catch (InvalidProductException e) {
			return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
		}
	}

	@PutMapping("/{id}")
	public ResponseEntity<?> update(@PathVariable Long id, @RequestBody ProductRequest request) {
		try {
			return ResponseEntity.ok(productService.update(id, request));
		} catch (InvalidProductException e) {
			return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
		} catch (ProductNotFoundException e) {
			return ResponseEntity.notFound().build();
		}
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<?> delete(@PathVariable Long id) {
		try {
			productService.delete(id);
			return ResponseEntity.noContent().build();
		} catch (InvalidProductException e) {
			return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
		}
	}

}
