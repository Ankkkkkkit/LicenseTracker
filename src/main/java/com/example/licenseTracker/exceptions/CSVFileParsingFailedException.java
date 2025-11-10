package com.example.licenseTracker.exceptions;

public class CSVFileParsingFailedException extends RuntimeException {
    public CSVFileParsingFailedException(String message) {
        super(message);
    }
}
