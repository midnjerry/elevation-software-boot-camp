package net.elevationsoftware.bootcamp.backend;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** Every endpoint here needs a token. SecurityConfig answers 401 before these run when it is missing. */
@RestController
@RequestMapping("/api/cart")
public class CartController {

	private final CartService cartService;

	public CartController(CartService cartService) {
		this.cartService = cartService;
	}

	@GetMapping
	public CartResponse getCart(@AuthenticationPrincipal AppUser user) {
		return CartResponse.from(cartService.getCart(user));
	}

	@PutMapping
	public ResponseEntity<?> replaceCart(@AuthenticationPrincipal AppUser user, @RequestBody CartRequest request) {
		try {
			return ResponseEntity.ok(CartResponse.from(cartService.replaceCart(user, request.items())));
		} catch (InvalidCartException e) {
			return ResponseEntity.badRequest().body(new ErrorResponse(e.getMessage()));
		}
	}

	/** POST, not PUT: merging the same guest cart twice adds the quantities twice. */
	@PostMapping("/merge")
	public CartResponse mergeCart(@AuthenticationPrincipal AppUser user, @RequestBody CartRequest request) {
		return CartResponse.from(cartService.mergeCart(user, request.items()));
	}

}
