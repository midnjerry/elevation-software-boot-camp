package net.elevationsoftware.bootcamp.backend.seed;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import net.elevationsoftware.bootcamp.backend.entity.AppUser;
import net.elevationsoftware.bootcamp.backend.entity.Role;
import net.elevationsoftware.bootcamp.backend.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.tuple;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class UserSeederTests {

	private UserRepository userRepository;
	private PasswordEncoder passwordEncoder;
	private List<AppUser> savedUsers;

	@BeforeEach
	void setUp() {
		userRepository = mock(UserRepository.class);
		passwordEncoder = mock(PasswordEncoder.class);
		savedUsers = new ArrayList<>();

		when(userRepository.findByEmail(any())).thenReturn(Optional.empty());
		when(userRepository.save(any(AppUser.class))).thenAnswer(call -> {
			savedUsers.add(call.getArgument(0));
			return call.getArgument(0);
		});
		when(passwordEncoder.encode(any())).thenAnswer(call -> "hash of " + call.getArgument(0));
	}

	@Test
	void addsTheAdminAndShopperWithHashedPasswords() {
		seeder("admin-secret", "shopper-secret").run();

		assertThat(savedUsers)
				.extracting(AppUser::getEmail, AppUser::getPasswordHash, AppUser::getRole)
				.containsExactly(
						tuple(UserSeeder.ADMIN_EMAIL, "hash of admin-secret", Role.ADMIN),
						tuple(UserSeeder.SHOPPER_EMAIL, "hash of shopper-secret", Role.SHOPPER));
	}

	@Test
	void skipsTheAdminWhenItsPasswordIsNotSet() {
		seeder("", "shopper-secret").run();

		assertThat(savedUsers).extracting(AppUser::getEmail).containsExactly(UserSeeder.SHOPPER_EMAIL);
	}

	@Test
	void skipsTheShopperWhenItsPasswordIsBlank() {
		seeder("admin-secret", "   ").run();

		assertThat(savedUsers).extracting(AppUser::getEmail).containsExactly(UserSeeder.ADMIN_EMAIL);
	}

	@Test
	void leavesAUserThatAlreadyExistsAlone() {
		when(userRepository.findByEmail(UserSeeder.ADMIN_EMAIL))
				.thenReturn(Optional.of(new AppUser(UserSeeder.ADMIN_EMAIL, "old hash", Role.ADMIN)));

		seeder("admin-secret", "shopper-secret").run();

		assertThat(savedUsers).extracting(AppUser::getEmail).containsExactly(UserSeeder.SHOPPER_EMAIL);
	}

	private UserSeeder seeder(String adminPassword, String shopperPassword) {
		return new UserSeeder(userRepository, passwordEncoder, adminPassword, shopperPassword);
	}

}
