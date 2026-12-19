package net.elevationsoftware.bootcamp.backend.controllers;

import net.elevationsoftware.bootcamp.backend.exceptions.ProductNotFoundException;
import net.elevationsoftware.bootcamp.backend.models.Product;
import net.elevationsoftware.bootcamp.backend.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class ProductController {

    @Autowired
    ProductService productService;


    @GetMapping("api/products")
    public ResponseEntity<List<Product>> getAllProducts(){
        return ResponseEntity.ok(productService.getAllProducts());
    }


    @GetMapping("/api/products/{id}")
    public ResponseEntity<Product> getProduct(@PathVariable Long id){
        try{
            return ResponseEntity.ok(productService.getProduct(id));
        } catch (ProductNotFoundException ex){
            return ResponseEntity.notFound().build();
        }
    }

}
