package net.elevationsoftware.bootcamp.backend.dto;

import net.elevationsoftware.bootcamp.backend.entity.Role;

public record LoginResponse(String token, String email, Role role) {

	public static LoginResponse from(LoginResult result) {
		return new LoginResponse(result.token(), result.user().getEmail(), result.user().getRole());
	}

}
