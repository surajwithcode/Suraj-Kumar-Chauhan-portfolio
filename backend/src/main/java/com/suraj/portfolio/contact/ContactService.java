package com.suraj.portfolio.contact;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Business logic. Saves the message, then announces it so the email is sent separately. */
@Service
public class ContactService {

    private final ContactMessageRepository repository;
    private final ApplicationEventPublisher events;

    public ContactService(ContactMessageRepository repository, ApplicationEventPublisher events) {
        this.repository = repository;
        this.events = events;
    }

    @Transactional
    public void submit(ContactRequest request) {
        if (request.website() != null && !request.website().isBlank()) {
            return; // bot: pretend success, store nothing
        }
        String subject = request.subject() == null || request.subject().isBlank()
                ? "Direct Inquiry"
                : request.subject().strip();

        ContactMessage saved = repository.save(new ContactMessage(
                request.name().strip(),
                request.email().strip(),
                subject,
                request.message().strip()));

        events.publishEvent(saved);
    }
}
