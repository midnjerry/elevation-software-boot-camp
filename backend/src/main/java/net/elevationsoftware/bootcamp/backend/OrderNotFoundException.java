package net.elevationsoftware.bootcamp.backend;

public class OrderNotFoundException extends RuntimeException {

	public OrderNotFoundException(Long id) {
		super("Order " + id + " was not found");
	}

}
