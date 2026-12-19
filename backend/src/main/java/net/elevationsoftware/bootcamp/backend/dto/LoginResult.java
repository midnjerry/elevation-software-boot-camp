package net.elevationsoftware.bootcamp.backend.dto;

import net.elevationsoftware.bootcamp.backend.entity.AppUser;

public record LoginResult(String token, AppUser user) {
}
