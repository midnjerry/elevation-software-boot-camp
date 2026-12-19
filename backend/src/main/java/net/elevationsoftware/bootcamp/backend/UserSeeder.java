package net.elevationsoftware.bootcamp.backend;

import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Adds one admin and one shopper to an empty user table. The logins are listed in the backend README.
 * They are for local use only.
 */
@Component
public class UserSeeder implements CommandLineRunner {

	static final String ADMIN_EMAIL = "admin@example.com";
	static final String ADMIN_PASSWORD = "admin123";
	static final String SHOPPER_EMAIL = "alex@example.com";
	static final String SHOPPER_PASSWORD = "shopper123";

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;

	public UserSeeder(UserRepository userRepository, PasswordEncoder passwordEncoder) {
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
	}

	@Override
	public void run(String... args) {
		if (userRepository.count() > 0) {
			return;
		}
		userRepository.saveAll(List.of(
				new AppUser(ADMIN_EMAIL, passwordEncoder.encode(ADMIN_PASSWORD), Role.ADMIN),
				new AppUser(SHOPPER_EMAIL, passwordEncoder.encode(SHOPPER_PASSWORD), Role.SHOPPER)));
	}

}
