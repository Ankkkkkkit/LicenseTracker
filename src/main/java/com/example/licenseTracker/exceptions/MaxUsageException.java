package com.example.licenseTracker.exceptions;

public class MaxUsageException extends RuntimeException {
    public MaxUsageException(String message) {
        super(message);
    }
}
