package com.suraj.portfolio.contact;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * DTO for incoming data. "website" is a honeypot: the field is hidden on the page,
 * so only bots fill it.
 */
public record ContactRequest(
        @NotBlank(message = "Name is required") @Size(max = 100, message = "Name is too long") String name,
        @NotBlank(message = "Email is required") @Email(message = "Enter a valid email")
        @Size(max = 150, message = "Email is too long") String email,
        @Size(max = 150, message = "Subject is too long") String subject,
        @NotBlank(message = "Message is required") @Size(max = 2000, message = "Message is too long") String message,
        String website) {
}
