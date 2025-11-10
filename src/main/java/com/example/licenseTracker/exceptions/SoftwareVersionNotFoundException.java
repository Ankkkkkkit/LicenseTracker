package com.example.licenseTracker.exceptions;

public class SoftwareVersionNotFoundException extends RuntimeException {
    public SoftwareVersionNotFoundException(String message) {
        super(message);
    }
}
