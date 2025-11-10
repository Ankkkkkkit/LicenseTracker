package com.example.licenseTracker.exceptions;

public class LicenseNotFoundException extends ResourceNotFoundException {
    public LicenseNotFoundException(String message) {
        super(message);
    }
}