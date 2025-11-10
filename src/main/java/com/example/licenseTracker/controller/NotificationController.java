package com.example.licenseTracker.controller;

import com.example.licenseTracker.model.License;
import com.example.licenseTracker.repository.LicenseRepository;
import com.example.licenseTracker.service.EmailService;
import jakarta.persistence.EntityNotFoundException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@PreAuthorize("hasRole('ADMIN')")
public class NotificationController {

    private static final Logger logger = LoggerFactory.getLogger(NotificationController.class);
    @Autowired
    private  EmailService emailService;
    @Autowired
    private  LicenseRepository licenseRepository;



    @PostMapping("/send-reminders")
    public ResponseEntity<Void> sendExpirationReminders(@RequestBody List<String> licenseKeys) {
        for (String key : licenseKeys) {
            License license = licenseRepository.findById(key)
                    .orElseThrow(() -> new EntityNotFoundException("License not found: " + key));

            if (license.getVendor() != null && license.getVendor().getSupportEmail() != null) {
                String to = license.getVendor().getSupportEmail();
                String subject = "License Expiration Reminder: " + license.getSoftwareName();
                String body = String.format("Dear %s,\n\nThis is a reminder that the license for '%s' (Key: %s) is set to expire on %s.\n\nPlease take the necessary action to renew it.\n\nThank you,\nLicense Tracker System", license.getVendor().getVendorName(), license.getSoftwareName(), license.getLicenseKey(), license.getValidTo().toString());
                emailService.sendSimpleMessage(to, subject, body);
                logger.info("Sent reminder for license {} to {}", key, to);
            }
        }
        return ResponseEntity.ok().build();
    }
}