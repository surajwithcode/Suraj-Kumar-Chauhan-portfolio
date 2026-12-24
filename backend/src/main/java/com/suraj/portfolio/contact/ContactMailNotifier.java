package com.suraj.portfolio.contact;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.TransactionalEventListener;

/**
 * Emails you about a new message. Runs only after the database commit, on another thread,
 * so a slow or broken mail server never delays or loses the visitor's message.
 */
@Component
public class ContactMailNotifier {

    private static final Logger log = LoggerFactory.getLogger(ContactMailNotifier.class);

    private final JavaMailSender mailSender;
    private final boolean enabled;
    private final String to;

    public ContactMailNotifier(JavaMailSender mailSender,
                               @Value("${app.mail.enabled}") boolean enabled,
                               @Value("${app.mail.to}") String to) {
        this.mailSender = mailSender;
        this.enabled = enabled;
        this.to = to;
    }

    @Async
    @TransactionalEventListener
    public void onNewMessage(ContactMessage message) {
        if (!enabled) {
            return;
        }
        try {
            SimpleMailMessage mail = new SimpleMailMessage();
            mail.setTo(to);
            mail.setReplyTo(message.getEmail());
            mail.setSubject("Portfolio: " + message.getSubject().replaceAll("[\\r\\n]+", " "));
            mail.setText("From: " + message.getName() + " <" + message.getEmail() + ">\n\n" + message.getMessage());
            mailSender.send(mail);
        } catch (MailException e) {
            log.error("Email failed for contact message id={}", message.getId(), e);
        }
    }
}
