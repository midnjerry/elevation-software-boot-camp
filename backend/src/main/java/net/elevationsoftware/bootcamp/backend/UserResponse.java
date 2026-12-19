package net.elevationsoftware.bootcamp.backend;

public record UserResponse(String email, Role role) {

	static UserResponse from(AppUser user) {
		return new UserResponse(user.getEmail(), user.getRole());
	}

}
