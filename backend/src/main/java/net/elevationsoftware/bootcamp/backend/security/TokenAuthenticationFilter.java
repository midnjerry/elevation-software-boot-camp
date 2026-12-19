package net.elevationsoftware.bootcamp.backend.security;

import java.io.IOException;
import java.util.List;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import net.elevationsoftware.bootcamp.backend.entity.AppUser;
import net.elevationsoftware.bootcamp.backend.exception.InvalidTokenException;
import net.elevationsoftware.bootcamp.backend.service.AuthService;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

/**
 * Reads "Authorization: Bearer token" and signs the request in as that user. A missing or bad token
 * leaves the request anonymous, so public endpoints still work and protected ones answer 401.
 */
class TokenAuthenticationFilter extends OncePerRequestFilter {

	private static final String BEARER = "Bearer ";

	private final AuthService authService;

	TokenAuthenticationFilter(AuthService authService) {
		this.authService = authService;
	}

	@Override
	protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
			throws ServletException, IOException {
		String header = request.getHeader(HttpHeaders.AUTHORIZATION);
		if (header != null && header.startsWith(BEARER)) {
			try {
				signIn(authService.currentUser(header.substring(BEARER.length())));
			} catch (InvalidTokenException e) {
				// Stay anonymous.
			}
		}
		chain.doFilter(request, response);
	}

	private void signIn(AppUser user) {
		var role = new SimpleGrantedAuthority("ROLE_" + user.getRole().name());
		SecurityContext context = SecurityContextHolder.createEmptyContext();
		context.setAuthentication(new UsernamePasswordAuthenticationToken(user, null, List.of(role)));
		SecurityContextHolder.setContext(context);
	}

}
