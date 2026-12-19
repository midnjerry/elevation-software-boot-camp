package net.elevationsoftware.bootcamp.backend.controller;

import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import org.springframework.transaction.annotation.Transactional;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class OrderControllerTests {

	@Autowired
	private MockMvc mockMvc;

	@Test
	void placesAValidOrderAndReturnsTheNewId() throws Exception {
		mockMvc.perform(placeOrder(1, 2))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.id").isNumber())
				.andExpect(jsonPath("$.total").value(48.0))
				.andExpect(jsonPath("$.items[0].productName").value("Canvas Tote"))
				.andExpect(jsonPath("$.items[0].quantity").value(2))
				.andExpect(jsonPath("$.items[0].price").value(24.0));

		mockMvc.perform(get("/api/products/1"))
				.andExpect(jsonPath("$.stock").value(16));
	}

	@Test
	void rejectsAQuantityAboveStockWith400() throws Exception {
		mockMvc.perform(placeOrder(1, 1000))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.message").isString());
	}

	@Test
	void returnsAPlacedOrderById() throws Exception {
		String body = mockMvc.perform(placeOrder(1, 1)).andReturn().getResponse().getContentAsString();
		Integer id = JsonPath.read(body, "$.id");

		mockMvc.perform(get("/api/orders/" + id))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.id").value(id))
				.andExpect(jsonPath("$.customerName").value("Jerry"))
				.andExpect(jsonPath("$.items[0].productName").value("Canvas Tote"));
	}

	@Test
	void returns404ForAnUnknownOrder() throws Exception {
		mockMvc.perform(get("/api/orders/999"))
				.andExpect(status().isNotFound());
	}

	private static MockHttpServletRequestBuilder placeOrder(long productId, int quantity) {
		return post("/api/orders")
				.contentType(MediaType.APPLICATION_JSON)
				.content("""
						{
						  "customerName": "Jerry",
						  "email": "jerry@example.com",
						  "address": "1 Main St",
						  "items": [{ "productId": %d, "quantity": %d }]
						}
						""".formatted(productId, quantity));
	}

}
