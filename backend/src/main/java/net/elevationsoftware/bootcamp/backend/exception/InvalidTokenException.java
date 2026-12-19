package net.elevationsoftware.bootcamp.backend.exception;

public class InvalidTokenException extends RuntimeException {

	public InvalidTokenException() {
		super("The token is missing or invalid.");
	}

}
