package net.elevationsoftware.bootcamp.backend;

/** One cart line sent at checkout. */
public record OrderLine(Long productId, Integer quantity) {
}
