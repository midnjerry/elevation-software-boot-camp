package net.elevationsoftware.bootcamp.backend;

/** Body of a 400 response, so the UI can show what was wrong. */
public record ErrorResponse(String message) {
}
