package net.elevationsoftware.bootcamp.backend.exception;

/** One message for a wrong email and a wrong password, so a caller cannot tell which accounts exist. */
public class LoginFailedException extends RuntimeException {

	public LoginFailedException() {
		super("Email or password is wrong.");
	}

}
