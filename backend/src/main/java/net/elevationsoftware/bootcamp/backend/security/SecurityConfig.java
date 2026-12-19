package net.elevationsoftware.bootcamp.backend.security;

import net.elevationsoftware.bootcamp.backend.service.AuthService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

	@Bean
	public PasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder();
	}

	@Bean
	public SecurityFilterChain securityFilterChain(HttpSecurity http, AuthService authService) throws Exception {
		http
				// The UI sends a token header, not a session cookie, so there is nothing for CSRF to protect.
				.csrf(AbstractHttpConfigurer::disable)
				// Applies the CORS rules in WebConfig to every response, 401 and 403 included.
				.cors(Customizer.withDefaults())
				.sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
				.exceptionHandling(errors -> errors.authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)))
				.addFilterBefore(new TokenAuthenticationFilter(authService), UsernamePasswordAuthenticationFilter.class)
				// Reads and writes share /api/products, so the rules look at the method as well as the path.
				.authorizeHttpRequests(rules -> rules
						.requestMatchers(HttpMethod.POST, "/api/products").hasRole("ADMIN")
						.requestMatchers(HttpMethod.PUT, "/api/products/*").hasRole("ADMIN")
						.requestMatchers(HttpMethod.DELETE, "/api/products/*").hasRole("ADMIN")
						.requestMatchers("/api/me", "/api/cart", "/api/cart/**").authenticated()
						.anyRequest().permitAll());
		return http.build();
	}

}
