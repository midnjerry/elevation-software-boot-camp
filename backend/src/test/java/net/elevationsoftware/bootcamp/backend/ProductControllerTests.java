package net.elevationsoftware.bootcamp.backend;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ProductControllerTests {

	@Autowired
	private MockMvc mockMvc;

	@Test
	void listReturnsTheSeededProducts() throws Exception {
		mockMvc.perform(get("/api/products"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.length()").value(10))
				.andExpect(jsonPath("$[0].name").value("Canvas Tote"));
	}

	@Test
	void detailReturnsOneProduct() throws Exception {
		mockMvc.perform(get("/api/products/1"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.id").value(1))
				.andExpect(jsonPath("$.name").value("Canvas Tote"))
				.andExpect(jsonPath("$.description").value("Heavy cotton tote for everyday use."))
				.andExpect(jsonPath("$.price").value(24.0))
				.andExpect(jsonPath("$.stock").value(18))
				.andExpect(jsonPath("$.imageUrl").value("products/canvas-tote.jpg"));
	}

	@Test
	void detailReturns404ForAnUnknownId() throws Exception {
		mockMvc.perform(get("/api/products/999"))
				.andExpect(status().isNotFound());
	}

}
