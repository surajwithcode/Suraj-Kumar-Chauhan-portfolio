package com.suraj.portfolio.common;

public class TooManyRequestsException extends RuntimeException {
    public TooManyRequestsException() {
        super("Too many messages. Please try again after some time.");
    }
}
