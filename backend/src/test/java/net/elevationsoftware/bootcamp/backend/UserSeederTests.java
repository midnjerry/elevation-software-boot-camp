package net.elevationsoftware.bootcamp.backend;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class UserSeederTests {

	@Autowired
	private UserSeeder userSeeder;

	@Autowired
	private UserRepository userRepository;

	@Autowired
	private PasswordEncoder passwordEncoder;

	@Test
	void seedsOneAdminAndOneShopper() {
		assertThat(userRepository.findByEmail(UserSeeder.ADMIN_EMAIL)).get()
				.extracting(AppUser::getRole).isEqualTo(Role.ADMIN);
		assertThat(userRepository.findByEmail(UserSeeder.SHOPPER_EMAIL)).get()
				.extracting(AppUser::getRole).isEqualTo(Role.SHOPPER);
	}

	@Test
	void storesAHashAndNeverThePlainPassword() {
		AppUser admin = userRepository.findByEmail(UserSeeder.ADMIN_EMAIL).orElseThrow();

		assertThat(admin.getPasswordHash()).isNotEqualTo(UserSeeder.ADMIN_PASSWORD);
		assertThat(passwordEncoder.matches(UserSeeder.ADMIN_PASSWORD, admin.getPasswordHash())).isTrue();
	}

	@Test
	void runningAgainDoesNotDuplicateUsers() {
		userSeeder.run();

		assertThat(userRepository.count()).isEqualTo(2);
	}

}
