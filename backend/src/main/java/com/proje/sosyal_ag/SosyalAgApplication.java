package com.proje.sosyal_ag;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@EnableScheduling
@SpringBootApplication
public class SosyalAgApplication {

	public static void main(String[] args) {
		SpringApplication.run(SosyalAgApplication.class, args);
	}

}
