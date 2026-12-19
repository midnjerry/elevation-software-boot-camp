package net.elevationsoftware.bootcamp.backend.controller;

import net.elevationsoftware.bootcamp.backend.seed.UserSeeder;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class AuthControllerTests {

	@Autowired
	private MockMvc mockMvc;

	@Test
	void loginReturnsATokenWithTheEmailAndRole() throws Exception {
		mockMvc.perform(post("/api/login")
						.contentType(MediaType.APPLICATION_JSON)
						.content(login(UserSeeder.ADMIN_EMAIL, TestLogins.ADMIN_PASSWORD)))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.token").isString())
				.andExpect(jsonPath("$.email").value(UserSeeder.ADMIN_EMAIL))
				.andExpect(jsonPath("$.role").value("ADMIN"));
	}

	@Test
	void wrongPasswordReturns401WithoutSayingWhichPartWasWrong() throws Exception {
		mockMvc.perform(post("/api/login")
						.contentType(MediaType.APPLICATION_JSON)
						.content(login(UserSeeder.ADMIN_EMAIL, "wrong-password")))
				.andExpect(status().isUnauthorized())
				.andExpect(jsonPath("$.message").value("Email or password is wrong."));
	}

	@Test
	void meReturnsTheSignedInUser() throws Exception {
		mockMvc.perform(get("/api/me").header(HttpHeaders.AUTHORIZATION, TestLogins.shopper(mockMvc)))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.email").value(UserSeeder.SHOPPER_EMAIL))
				.andExpect(jsonPath("$.role").value("SHOPPER"));
	}

	@Test
	void meWithoutATokenReturns401() throws Exception {
		mockMvc.perform(get("/api/me"))
				.andExpect(status().isUnauthorized());
	}

	@Test
	void meWithAnInvalidTokenReturns401() throws Exception {
		mockMvc.perform(get("/api/me").header(HttpHeaders.AUTHORIZATION, "Bearer made-up"))
				.andExpect(status().isUnauthorized());
	}

	private static String login(String email, String password) {
		return "{ \"email\": \"%s\", \"password\": \"%s\" }".formatted(email, password);
	}

}
