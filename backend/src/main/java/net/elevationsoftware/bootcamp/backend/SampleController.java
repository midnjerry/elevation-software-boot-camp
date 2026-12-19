package net.elevationsoftware.bootcamp.backend;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class SampleController {

	@GetMapping(value = "/api/test")
	public String test() {

		return "hello world";
	}

}
