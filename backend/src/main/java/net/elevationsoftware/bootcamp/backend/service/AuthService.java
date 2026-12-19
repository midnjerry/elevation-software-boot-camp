package net.elevationsoftware.bootcamp.backend.service;

import java.security.SecureRandom;
import java.util.Base64;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import net.elevationsoftware.bootcamp.backend.dto.LoginResult;
import net.elevationsoftware.bootcamp.backend.entity.AppUser;
import net.elevationsoftware.bootcamp.backend.exception.InvalidTokenException;
import net.elevationsoftware.bootcamp.backend.exception.LoginFailedException;
import net.elevationsoftware.bootcamp.backend.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

/**
 * Checks logins and hands out tokens. Tokens are random and kept in memory, so a backend restart
 * signs everyone out. Saved carts are in the database and come back on the next login.
 */
@Service
public class AuthService {

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	private final SecureRandom random = new SecureRandom();
	private final Map<String, Long> userIdsByToken = new ConcurrentHashMap<>();

	public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
	}

	public LoginResult login(String email, String password) {
		if (email == null || password == null) {
			throw new LoginFailedException();
		}
		AppUser user = userRepository.findByEmail(email.trim().toLowerCase(Locale.ROOT))
				.filter(found -> passwordEncoder.matches(password, found.getPasswordHash()))
				.orElseThrow(LoginFailedException::new);

		String token = newToken();
		userIdsByToken.put(token, user.getId());
		return new LoginResult(token, user);
	}

	public AppUser currentUser(String token) {
		Long userId = token == null ? null : userIdsByToken.get(token);
		if (userId == null) {
			throw new InvalidTokenException();
		}
		return userRepository.findById(userId).orElseThrow(InvalidTokenException::new);
	}

	private String newToken() {
		byte[] bytes = new byte[32];
		random.nextBytes(bytes);
		return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
	}

}
