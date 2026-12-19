package net.elevationsoftware.bootcamp.backend.exception;

public class ProductNotFoundException extends RuntimeException {

	public ProductNotFoundException(Long id) {
		super("Product " + id + " was not found");
	}

}
