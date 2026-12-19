package net.elevationsoftware.bootcamp.backend.controller;

import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class ProductControllerTests {

	private static final String RAIN_JACKET = """
			{ "name": "Rain Jacket", "description": "Light shell.", "price": 39.50, "stock": 4, "imageUrl": "" }
			""";

	@Autowired
	private MockMvc mockMvc;

	private String admin;

	@BeforeEach
	void signInAsAdmin() throws Exception {
		admin = TestLogins.admin(mockMvc);
	}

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

	@Test
	void createReturns201AndTheNewProduct() throws Exception {
		mockMvc.perform(post("/api/products")
						.header(HttpHeaders.AUTHORIZATION, admin)
						.contentType(MediaType.APPLICATION_JSON)
						.content(RAIN_JACKET))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.id").isNumber())
				.andExpect(jsonPath("$.name").value("Rain Jacket"))
				.andExpect(jsonPath("$.stock").value(4));
	}

	@Test
	void createReturns400ForABlankName() throws Exception {
		mockMvc.perform(post("/api/products")
						.header(HttpHeaders.AUTHORIZATION, admin)
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{ "name": "", "price": 10, "stock": 1 }
								"""))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.message").value("Name is required."));
	}

	@Test
	void updateReturns200AndTheSavedProduct() throws Exception {
		mockMvc.perform(put("/api/products/1")
						.header(HttpHeaders.AUTHORIZATION, admin)
						.contentType(MediaType.APPLICATION_JSON)
						.content(RAIN_JACKET))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.id").value(1))
				.andExpect(jsonPath("$.name").value("Rain Jacket"));
	}

	@Test
	void updateReturns404ForAnUnknownId() throws Exception {
		mockMvc.perform(put("/api/products/999")
						.header(HttpHeaders.AUTHORIZATION, admin)
						.contentType(MediaType.APPLICATION_JSON)
						.content(RAIN_JACKET))
				.andExpect(status().isNotFound());
	}

	@Test
	void deleteReturns204AndASecondDeleteStillReturns204() throws Exception {
		String body = mockMvc.perform(post("/api/products")
						.header(HttpHeaders.AUTHORIZATION, admin)
						.contentType(MediaType.APPLICATION_JSON)
						.content(RAIN_JACKET))
				.andReturn().getResponse().getContentAsString();
		Integer id = JsonPath.read(body, "$.id");

		mockMvc.perform(delete("/api/products/" + id).header(HttpHeaders.AUTHORIZATION, admin))
				.andExpect(status().isNoContent())
				.andExpect(content().string(""));
		mockMvc.perform(delete("/api/products/" + id).header(HttpHeaders.AUTHORIZATION, admin))
				.andExpect(status().isNoContent());
		mockMvc.perform(get("/api/products/" + id))
				.andExpect(status().isNotFound());
	}

	@Test
	void deleteTakesTheProductOutOfSavedCarts() throws Exception {
		String body = mockMvc.perform(post("/api/products")
						.header(HttpHeaders.AUTHORIZATION, admin)
						.contentType(MediaType.APPLICATION_JSON)
						.content(RAIN_JACKET))
				.andReturn().getResponse().getContentAsString();
		Integer id = JsonPath.read(body, "$.id");
		String shopper = TestLogins.shopper(mockMvc);
		mockMvc.perform(put("/api/cart")
				.header(HttpHeaders.AUTHORIZATION, shopper)
				.contentType(MediaType.APPLICATION_JSON)
				.content("{ \"items\": [{ \"productId\": %d, \"quantity\": 1 }] }".formatted(id)));

		mockMvc.perform(delete("/api/products/" + id).header(HttpHeaders.AUTHORIZATION, admin))
				.andExpect(status().isNoContent());
		mockMvc.perform(get("/api/cart").header(HttpHeaders.AUTHORIZATION, shopper))
				.andExpect(jsonPath("$.items.length()").value(0));
	}

	@Test
	void deleteReturns400WhenAnOrderUsesTheProduct() throws Exception {
		mockMvc.perform(post("/api/orders")
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
						{ "customerName": "Jerry", "email": "jerry@example.com", "address": "1 Main St",
						  "items": [{ "productId": 2, "quantity": 1 }] }
						"""));

		mockMvc.perform(delete("/api/products/2").header(HttpHeaders.AUTHORIZATION, admin))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.message").isString());
	}

	@Test
	void writesWithoutATokenReturn401() throws Exception {
		mockMvc.perform(post("/api/products").contentType(MediaType.APPLICATION_JSON).content(RAIN_JACKET))
				.andExpect(status().isUnauthorized());
		mockMvc.perform(put("/api/products/1").contentType(MediaType.APPLICATION_JSON).content(RAIN_JACKET))
				.andExpect(status().isUnauthorized());
		mockMvc.perform(delete("/api/products/1"))
				.andExpect(status().isUnauthorized());
	}

	@Test
	void writesWithAShopperTokenReturn403() throws Exception {
		mockMvc.perform(post("/api/products")
						.header(HttpHeaders.AUTHORIZATION, TestLogins.shopper(mockMvc))
						.contentType(MediaType.APPLICATION_JSON)
						.content(RAIN_JACKET))
				.andExpect(status().isForbidden());
	}

}
