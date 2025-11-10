package com.example.licenseTracker.exceptions;

public class DeviceNotFoundException extends ResourceNotFoundException {
    public DeviceNotFoundException(String message) {
        super(message);
    }
}