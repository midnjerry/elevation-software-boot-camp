package net.elevationsoftware.bootcamp.backend.controller;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import org.springframework.transaction.annotation.Transactional;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class CartControllerTests {

	private static final String TWO_TOTES = """
			{ "items": [{ "productId": 1, "quantity": 2 }] }
			""";

	@Autowired
	private MockMvc mockMvc;

	private String shopper;

	@BeforeEach
	void signInAsShopper() throws Exception {
		shopper = TestLogins.shopper(mockMvc);
	}

	@Test
	void readingOrSavingWithoutATokenReturns401() throws Exception {
		mockMvc.perform(get("/api/cart"))
				.andExpect(status().isUnauthorized());
		mockMvc.perform(put("/api/cart").contentType(MediaType.APPLICATION_JSON).content(TWO_TOTES))
				.andExpect(status().isUnauthorized());
	}

	@Test
	void putSavesTheItemsAndReturnsTheCart() throws Exception {
		saveCart(shopper, TWO_TOTES)
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.items.length()").value(1))
				.andExpect(jsonPath("$.items[0].productId").value(1))
				.andExpect(jsonPath("$.items[0].name").value("Canvas Tote"))
				.andExpect(jsonPath("$.items[0].price").value(24.0))
				.andExpect(jsonPath("$.items[0].imageUrl").value("products/canvas-tote.jpg"))
				.andExpect(jsonPath("$.items[0].stock").value(18))
				.andExpect(jsonPath("$.items[0].quantity").value(2));
	}

	@Test
	void putAboveStockReturns400WithTheReason() throws Exception {
		saveCart(shopper, """
				{ "items": [{ "productId": 1, "quantity": 500 }] }
				""")
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.message").value("Only 18 Canvas Tote left in stock."));
	}

	@Test
	void sendingTheSamePutTwiceLeavesTheSameCart() throws Exception {
		saveCart(shopper, TWO_TOTES);
		saveCart(shopper, TWO_TOTES)
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.items.length()").value(1))
				.andExpect(jsonPath("$.items[0].quantity").value(2));
	}

	@Test
	void getReturnsTheSavedItems() throws Exception {
		saveCart(shopper, TWO_TOTES);

		mockMvc.perform(get("/api/cart").header(HttpHeaders.AUTHORIZATION, shopper))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.items[0].productId").value(1))
				.andExpect(jsonPath("$.items[0].quantity").value(2));
	}

	@Test
	void aSecondUserDoesNotSeeTheFirstUsersCart() throws Exception {
		saveCart(shopper, TWO_TOTES);

		mockMvc.perform(get("/api/cart").header(HttpHeaders.AUTHORIZATION, TestLogins.admin(mockMvc)))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.items.length()").value(0));
	}

	@Test
	void mergeAddsTheGuestCartToTheSavedCartAndCapsAtStock() throws Exception {
		saveCart(shopper, """
				{ "items": [{ "productId": 1, "quantity": 10 }] }
				""");

		mockMvc.perform(post("/api/cart/merge")
						.header(HttpHeaders.AUTHORIZATION, shopper)
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{ "items": [{ "productId": 1, "quantity": 12 }, { "productId": 4, "quantity": 1 }] }
								"""))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.items[0].productId").value(1))
				.andExpect(jsonPath("$.items[0].quantity").value(18))
				.andExpect(jsonPath("$.items[1].productId").value(4))
				.andExpect(jsonPath("$.items[1].quantity").value(1));
	}

	@Test
	void placingAnOrderWhileSignedInClearsTheSavedCart() throws Exception {
		saveCart(shopper, TWO_TOTES);

		mockMvc.perform(post("/api/orders")
						.header(HttpHeaders.AUTHORIZATION, shopper)
						.contentType(MediaType.APPLICATION_JSON)
						.content("""
								{ "customerName": "Alex", "email": "alex@example.com", "address": "1 Main St",
								  "items": [{ "productId": 1, "quantity": 2 }] }
								"""))
				.andExpect(status().isCreated());

		mockMvc.perform(get("/api/cart").header(HttpHeaders.AUTHORIZATION, shopper))
				.andExpect(jsonPath("$.items.length()").value(0));
	}

	private ResultActions saveCart(String token, String body) throws Exception {
		return mockMvc.perform(put("/api/cart")
				.header(HttpHeaders.AUTHORIZATION, token)
				.contentType(MediaType.APPLICATION_JSON)
				.content(body));
	}

}
