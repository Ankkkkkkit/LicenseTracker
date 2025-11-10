package com.example.licenseTracker.exceptions;

public class UserCredentialsWrongException extends RuntimeException {
    public UserCredentialsWrongException(String message) {
        super(message);
    }
}
