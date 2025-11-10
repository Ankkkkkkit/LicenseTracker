package com.example.licenseTracker.exceptions;

public class InvalidCSVFile extends RuntimeException {
    public InvalidCSVFile(String message) {
        super(message);
    }
}
