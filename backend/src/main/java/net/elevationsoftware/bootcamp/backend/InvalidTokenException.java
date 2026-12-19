package net.elevationsoftware.bootcamp.backend;

public class InvalidTokenException extends RuntimeException {

	public InvalidTokenException() {
		super("The token is missing or invalid.");
	}

}
