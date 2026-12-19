package net.elevationsoftware.bootcamp.backend;

import java.util.List;

/** The checkout body: shipping details and the cart lines. */
public record PlaceOrderRequest(String customerName, String email, String address, List<OrderLine> items) {
}
