package com.suraj.portfolio.contact;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.context.ApplicationEventPublisher;

@ExtendWith(MockitoExtension.class)
class ContactServiceTest {

    @Mock ContactMessageRepository repository;
    @Mock ApplicationEventPublisher events;
    @InjectMocks ContactService service;

    @Test
    void savesTrimmedMessageWithDefaultSubject() {
        when(repository.save(any(ContactMessage.class))).thenAnswer(i -> i.getArgument(0));

        service.submit(new ContactRequest("  Asha  ", "asha@example.com", " ", "Hello", ""));

        ArgumentCaptor<ContactMessage> saved = ArgumentCaptor.forClass(ContactMessage.class);
        verify(repository).save(saved.capture());
        assertEquals("Asha", saved.getValue().getName());
        assertEquals("Direct Inquiry", saved.getValue().getSubject());
        verify(events).publishEvent((Object) saved.getValue());
    }

    @Test
    void ignoresBotsThatFillTheHoneypot() {
        service.submit(new ContactRequest("Bot", "bot@example.com", "x", "spam", "http://spam.example"));

        verifyNoInteractions(repository, events);
    }
}
