package net.elevationsoftware.bootcamp.backend;

import org.springframework.http.RequestEntity;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class SampleController {

	@GetMapping(value = "/api/test")
	public ResponseEntity<String> test() {

		return "hello world";
	}

}
