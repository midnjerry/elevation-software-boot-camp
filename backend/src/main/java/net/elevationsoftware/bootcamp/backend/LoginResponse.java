package net.elevationsoftware.bootcamp.backend;

public record LoginResponse(String token, String email, Role role) {

	static LoginResponse from(LoginResult result) {
		return new LoginResponse(result.token(), result.user().getEmail(), result.user().getRole());
	}

}
