package com.suraj.portfolio.config;

import java.time.Clock;
import java.time.Duration;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import com.suraj.portfolio.common.RateLimiter;

@Configuration
public class AppConfig {

    @Bean
    public RateLimiter contactRateLimiter() {
        return new RateLimiter(5, Duration.ofMinutes(10), Clock.systemUTC());
    }

    /** CORS: the browser only lets these frontend origins call the API. */
    @Bean
    public WebMvcConfigurer corsConfigurer(@Value("${app.cors.allowed-origins}") String[] origins) {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/api/**").allowedOrigins(origins).allowedMethods("POST");
            }
        };
    }
}
