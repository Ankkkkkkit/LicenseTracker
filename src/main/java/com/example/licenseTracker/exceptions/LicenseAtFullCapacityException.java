package com.example.licenseTracker.exceptions;

public class LicenseAtFullCapacityException extends RuntimeException {
    public LicenseAtFullCapacityException(String message) {
        super(message);
    }
}
