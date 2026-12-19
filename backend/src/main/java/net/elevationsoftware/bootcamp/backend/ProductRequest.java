package net.elevationsoftware.bootcamp.backend;

import java.math.BigDecimal;

/**
 * The body of a product create or update.
 * Stock arrives as a decimal so a value such as 2.5 can be rejected instead of rounded.
 */
public record ProductRequest(String name, String description, BigDecimal price, BigDecimal stock, String imageUrl) {
}
