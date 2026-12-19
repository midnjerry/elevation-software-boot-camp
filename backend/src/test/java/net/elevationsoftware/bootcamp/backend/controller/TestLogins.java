package net.elevationsoftware.bootcamp.backend.controller;

import com.jayway.jsonpath.JsonPath;
import net.elevationsoftware.bootcamp.backend.seed.UserSeeder;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;

/** Signs in as a seed user and returns the Authorization header value. */
final class TestLogins {

	/** The seed passwords set in src/test/resources/application.properties. */
	static final String ADMIN_PASSWORD = "test-admin-password";
	static final String SHOPPER_PASSWORD = "test-shopper-password";

	private TestLogins() {
	}

	static String admin(MockMvc mockMvc) throws Exception {
		return bearer(mockMvc, UserSeeder.ADMIN_EMAIL, ADMIN_PASSWORD);
	}

	static String shopper(MockMvc mockMvc) throws Exception {
		return bearer(mockMvc, UserSeeder.SHOPPER_EMAIL, SHOPPER_PASSWORD);
	}

	private static String bearer(MockMvc mockMvc, String email, String password) throws Exception {
		String body = mockMvc.perform(post("/api/login")
						.contentType(MediaType.APPLICATION_JSON)
						.content("{ \"email\": \"%s\", \"password\": \"%s\" }".formatted(email, password)))
				.andReturn().getResponse().getContentAsString();
		return "Bearer " + JsonPath.read(body, "$.token");
	}

}
