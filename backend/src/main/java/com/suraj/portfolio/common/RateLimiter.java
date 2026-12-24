package com.suraj.portfolio.common;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Allows at most {@code limit} requests per key in a sliding time window.
 * Kept in memory, so it resets on restart and works for a single server only.
 */
public class RateLimiter {

    private final int limit;
    private final Duration window;
    private final Clock clock;
    private final Map<String, Deque<Instant>> hits = new ConcurrentHashMap<>();

    public RateLimiter(int limit, Duration window, Clock clock) {
        this.limit = limit;
        this.window = window;
        this.clock = clock;
    }

    public boolean tryAcquire(String key) {
        Instant now = clock.instant();
        Instant cutoff = now.minus(window);
        // Drop keys with no recent requests so the map cannot grow forever.
        if (hits.size() > 1000) {
            hits.keySet().forEach(k -> hits.computeIfPresent(k,
                    (ignored, q) -> q.peekLast().isBefore(cutoff) ? null : q));
        }
        boolean[] allowed = {false};
        // compute() is atomic per key, so two parallel requests cannot both take the last slot.
        hits.compute(key, (ignored, queue) -> {
            Deque<Instant> q = queue == null ? new ArrayDeque<>() : queue;
            while (!q.isEmpty() && q.peekFirst().isBefore(cutoff)) {
                q.pollFirst();
            }
            if (q.size() < limit) {
                q.addLast(now);
                allowed[0] = true;
            }
            return q;
        });
        return allowed[0];
    }
}
