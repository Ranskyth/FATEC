package com.curso.boot.demo_mvc_2026_02;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = {"com.curso.boot.demo_mvc_2026_02", "com.curso.boot.demo_mvc_2026_02.domain", "com.curso.boot.web", "com.curso.boot.service", "com.curso.boot.dao"})
public class DemoMvc202602Application {

	public static void main(String[] args) {
		SpringApplication.run(DemoMvc202602Application.class, args);
	}

}
