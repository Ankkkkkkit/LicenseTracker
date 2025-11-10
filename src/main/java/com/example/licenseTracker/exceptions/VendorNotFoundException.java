package com.example.licenseTracker.exceptions;

public class VendorNotFoundException extends ResourceNotFoundException {
    public VendorNotFoundException(String message) {
        super(message);
    }
}