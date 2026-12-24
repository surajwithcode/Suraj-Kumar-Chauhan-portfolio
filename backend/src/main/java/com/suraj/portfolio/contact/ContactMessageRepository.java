package com.suraj.portfolio.contact;

import org.springframework.data.jpa.repository.JpaRepository;

/** Spring Data writes the implementation (save, findById, ...) at runtime. */
public interface ContactMessageRepository extends JpaRepository<ContactMessage, Long> {
}
