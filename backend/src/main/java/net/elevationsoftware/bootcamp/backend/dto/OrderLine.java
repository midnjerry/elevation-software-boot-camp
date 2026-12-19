package net.elevationsoftware.bootcamp.backend.dto;

/** One cart line sent at checkout. */
public record OrderLine(Long productId, Integer quantity) {
}
