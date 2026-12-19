package net.elevationsoftware.bootcamp.backend.dto;

import java.util.List;

public record CartRequest(List<CartLine> items) {

	public CartRequest {
		items = items == null ? List.of() : items;
	}

}
