package net.elevationsoftware.bootcamp.backend.seed;

import lombok.extern.slf4j.Slf4j;
import net.elevationsoftware.bootcamp.backend.entity.AppUser;
import net.elevationsoftware.bootcamp.backend.entity.Role;
import net.elevationsoftware.bootcamp.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Adds a local admin and shopper when they are missing. Their passwords come from the ADMIN_PASSWORD and
 * SHOPPER_PASSWORD environment variables, so they are never in git. A user whose password is not set is skipped.
 */
@Slf4j
@Component
public class UserSeeder implements CommandLineRunner {

	public static final String ADMIN_EMAIL = "admin@example.com";
	public static final String SHOPPER_EMAIL = "alex@example.com";

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	private final String adminPassword;
	private final String shopperPassword;

	public UserSeeder(UserRepository userRepository, PasswordEncoder passwordEncoder,
			@Value("${app.seed.admin-password:}") String adminPassword,
			@Value("${app.seed.shopper-password:}") String shopperPassword) {
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
		this.adminPassword = adminPassword;
		this.shopperPassword = shopperPassword;
	}

	@Override
	public void run(String... args) {
		addIfMissing(ADMIN_EMAIL, adminPassword, Role.ADMIN, "ADMIN_PASSWORD");
		addIfMissing(SHOPPER_EMAIL, shopperPassword, Role.SHOPPER, "SHOPPER_PASSWORD");
	}

	private void addIfMissing(String email, String password, Role role, String variable) {
		if (userRepository.findByEmail(email).isPresent()) {
			return;
		}
		if (password == null || password.isBlank()) {
			log.warn("{} is not set, so {} was not added.", variable, email);
			return;
		}
		userRepository.save(new AppUser(email, passwordEncoder.encode(password), role));
	}

}
