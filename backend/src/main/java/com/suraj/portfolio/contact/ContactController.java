package com.suraj.portfolio.contact;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.suraj.portfolio.common.ApiResponse;
import com.suraj.portfolio.common.RateLimiter;
import com.suraj.portfolio.common.TooManyRequestsException;

/** HTTP layer only: validate, rate limit, hand over to the service. */
@RestController
@RequestMapping("/api/v1/contact")
public class ContactController {

    private final ContactService service;
    private final RateLimiter rateLimiter;

    public ContactController(ContactService service, RateLimiter rateLimiter) {
        this.service = service;
        this.rateLimiter = rateLimiter;
    }

    @PostMapping
    public ResponseEntity<ApiResponse> submit(@Valid @RequestBody ContactRequest request,
                                              HttpServletRequest http) {
        // Behind a hosting proxy, configure forwarded headers, or all visitors share one address.
        if (!rateLimiter.tryAcquire(http.getRemoteAddr())) {
            throw new TooManyRequestsException();
        }
        service.submit(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Thank you! Your message has been received."));
    }
}
