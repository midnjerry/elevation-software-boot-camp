package net.elevationsoftware.bootcamp.backend.dto;

import net.elevationsoftware.bootcamp.backend.entity.AppUser;
import net.elevationsoftware.bootcamp.backend.entity.Role;

public record UserResponse(String email, Role role) {

	public static UserResponse from(AppUser user) {
		return new UserResponse(user.getEmail(), user.getRole());
	}

}
