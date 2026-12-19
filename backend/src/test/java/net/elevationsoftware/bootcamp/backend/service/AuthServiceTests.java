package net.elevationsoftware.bootcamp.backend.service;

import java.util.Optional;

import net.elevationsoftware.bootcamp.backend.dto.LoginResult;
import net.elevationsoftware.bootcamp.backend.entity.AppUser;
import net.elevationsoftware.bootcamp.backend.entity.Role;
import net.elevationsoftware.bootcamp.backend.exception.InvalidTokenException;
import net.elevationsoftware.bootcamp.backend.exception.LoginFailedException;
import net.elevationsoftware.bootcamp.backend.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class AuthServiceTests {

	// Strength 4 keeps BCrypt quick in tests. The app uses the default strength.
	private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder(4);
	private UserRepository userRepository;
	private AuthService authService;
	private AppUser admin;

	@BeforeEach
	void setUp() {
		userRepository = mock(UserRepository.class);
		authService = new AuthService(userRepository, passwordEncoder);
		admin = new AppUser("admin@example.com", passwordEncoder.encode("right-password"), Role.ADMIN);
		admin.setId(1L);
		when(userRepository.findByEmail("admin@example.com")).thenReturn(Optional.of(admin));
		when(userRepository.findById(1L)).thenReturn(Optional.of(admin));
	}

	@Test
	void loginReturnsATokenAndTheUser() {
		LoginResult result = authService.login("admin@example.com", "right-password");

		assertThat(result.token()).isNotBlank();
		assertThat(result.user()).isSameAs(admin);
	}

	@Test
	void loginIgnoresCaseAndSpacesInTheEmail() {
		LoginResult result = authService.login("  Admin@Example.com ", "right-password");

		assertThat(result.user()).isSameAs(admin);
	}

	@Test
	void wrongPasswordThrowsLoginFailed() {
		assertThatThrownBy(() -> authService.login("admin@example.com", "wrong-password"))
				.isInstanceOf(LoginFailedException.class)
				.hasMessage("Email or password is wrong.");
	}

	@Test
	void unknownEmailThrowsTheSameLoginFailed() {
		assertThatThrownBy(() -> authService.login("nobody@example.com", "right-password"))
				.isInstanceOf(LoginFailedException.class)
				.hasMessage("Email or password is wrong.");
	}

	@Test
	void missingEmailOrPasswordThrowsLoginFailed() {
		assertThatThrownBy(() -> authService.login(null, "right-password")).isInstanceOf(LoginFailedException.class);
		assertThatThrownBy(() -> authService.login("admin@example.com", null)).isInstanceOf(LoginFailedException.class);
	}

	@Test
	void eachLoginIssuesANewToken() {
		String first = authService.login("admin@example.com", "right-password").token();
		String second = authService.login("admin@example.com", "right-password").token();

		assertThat(first).isNotEqualTo(second);
		assertThat(authService.currentUser(first)).isSameAs(admin);
		assertThat(authService.currentUser(second)).isSameAs(admin);
	}

	@Test
	void currentUserReadsTheUserBackFromTheToken() {
		String token = authService.login("admin@example.com", "right-password").token();

		assertThat(authService.currentUser(token)).isSameAs(admin);
	}

	@Test
	void currentUserRejectsAnUnknownOrMissingToken() {
		assertThatThrownBy(() -> authService.currentUser("made-up")).isInstanceOf(InvalidTokenException.class);
		assertThatThrownBy(() -> authService.currentUser(null)).isInstanceOf(InvalidTokenException.class);
	}

}
