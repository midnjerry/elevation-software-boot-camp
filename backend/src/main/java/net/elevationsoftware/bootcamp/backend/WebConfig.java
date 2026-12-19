package net.elevationsoftware.bootcamp.backend;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

	@Override
	public void addCorsMappings(CorsRegistry registry) {
		registry.addMapping("/api/**")
				.allowedOriginPatterns(
						"http://localhost:*",
						"https://*.netlify.app",
						"https://*.trycloudflare.com")
				.allowedMethods("GET");
	}

}
