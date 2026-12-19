package net.elevationsoftware.bootcamp.backend;

import java.net.URI;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

	private final OrderService orderService;
	private final CartService cartService;

	public OrderController(OrderService orderService, CartService cartService) {
		this.orderService = orderService;
		this.cartService = cartService;
	}

	/** Guests can order. When a signed-in shopper orders, their saved cart is emptied too. */
	@PostMapping
	public ResponseEntity<?> placeOrder(@RequestBody PlaceOrderRequest request, @AuthenticationPrincipal AppUser user) {
		try {
			StoreOrder order = orderService.placeOrder(request);
			if (user != null) {
				cartService.clearCart(user);
			}
			return ResponseEntity.created(URI.create("/api/orders/" + order.getId()))
					.body(OrderResponse.from(order));
		} catch (InvalidOrderException e) {
			return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
		}
	}

	@GetMapping("/{id}")
	public ResponseEntity<OrderResponse> findById(@PathVariable Long id) {
		try {
			return ResponseEntity.ok(OrderResponse.from(orderService.findById(id)));
		} catch (OrderNotFoundException e) {
			return ResponseEntity.notFound().build();
		}
	}

}
