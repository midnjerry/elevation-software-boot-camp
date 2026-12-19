package net.elevationsoftware.bootcamp.backend;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.containsString;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class WebConfigTests {

	@Autowired
	private MockMvc mockMvc;

	@Test
	void allowsJsonWritesFromTheLocalUi() throws Exception {
		mockMvc.perform(options("/api/orders")
						.header("Origin", "http://localhost:4200")
						.header("Access-Control-Request-Method", "POST")
						.header("Access-Control-Request-Headers", "Content-Type"))
				.andExpect(status().isOk())
				.andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:4200"))
				.andExpect(header().string("Access-Control-Allow-Methods", containsString("POST")))
				.andExpect(header().string("Access-Control-Allow-Methods", containsString("PUT")))
				.andExpect(header().string("Access-Control-Allow-Methods", containsString("DELETE")));
	}

	@Test
	void allowsWritesFromANetlifyBranchSite() throws Exception {
		mockMvc.perform(options("/api/products/1")
						.header("Origin", "https://clement--elevation-software-boot-camp.netlify.app")
						.header("Access-Control-Request-Method", "PUT")
						.header("Access-Control-Request-Headers", "Content-Type"))
				.andExpect(status().isOk());
	}

}
