package net.elevationsoftware.bootcamp.backend.controller;

import net.elevationsoftware.bootcamp.backend.dto.ErrorResponse;
import net.elevationsoftware.bootcamp.backend.dto.LoginRequest;
import net.elevationsoftware.bootcamp.backend.dto.LoginResponse;
import net.elevationsoftware.bootcamp.backend.dto.UserResponse;
import net.elevationsoftware.bootcamp.backend.entity.AppUser;
import net.elevationsoftware.bootcamp.backend.exception.LoginFailedException;
import net.elevationsoftware.bootcamp.backend.service.AuthService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class AuthController {

	private final AuthService authService;

	public AuthController(AuthService authService) {
		this.authService = authService;
	}

	@PostMapping("/login")
	public ResponseEntity<?> login(@RequestBody LoginRequest request) {
		try {
			return ResponseEntity.ok(LoginResponse.from(authService.login(request.email(), request.password())));
		} catch (LoginFailedException e) {
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(new ErrorResponse(e.getMessage()));
		}
	}

	/** SecurityConfig answers 401 before this runs when the token is missing or invalid. */
	@GetMapping("/me")
	public UserResponse me(@AuthenticationPrincipal AppUser user) {
		return UserResponse.from(user);
	}

}
