package com.example.licenseTracker.controller;

import com.example.licenseTracker.dto.AssignmentDto;
import com.example.licenseTracker.dto.DeviceDto;
import com.example.licenseTracker.dto.LicenseDto;
import com.example.licenseTracker.service.LicenseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RequestParam;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;



@RestController
@RequestMapping("/api/licenses")
public class LicenseController {

    private static final Logger logger = LoggerFactory.getLogger(LicenseController.class);

    @Autowired
    private LicenseService licenseService;



    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Page<LicenseDto> getAllLicenses(
            @RequestParam(required = false, defaultValue = "") String filter,
            Pageable pageable) {
        return licenseService.getAllLicenses(filter, pageable);
    }

    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<LicenseDto>> getAllLicensesSimple() {
        return ResponseEntity.ok(licenseService.getAllLicenses("", Pageable.unpaged()).getContent());
    }

    @GetMapping("/{licenseKey}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<LicenseDto> getLicenseByKey(@PathVariable String licenseKey) {
        return ResponseEntity.ok(licenseService.getLicenseByKey(licenseKey));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'PROCUREMENT_OFFICER')")
    public ResponseEntity<LicenseDto> createLicense(@RequestBody LicenseDto licenseDto) {
        logger.info("Request received to create a new license for software: {}", licenseDto.getSoftwareName());
        LicenseDto createdLicense = licenseService.createLicense(licenseDto);
        logger.info("License created successfully with key: {}", createdLicense.getLicenseKey());
        return new ResponseEntity<>(createdLicense, HttpStatus.CREATED);
    }

    @PutMapping("/{licenseKey}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<LicenseDto> updateLicense(@PathVariable String licenseKey, @RequestBody LicenseDto licenseDto) {
        logger.info("Request received to update license with key: {}", licenseKey);
        return ResponseEntity.ok(licenseService.updateLicense(licenseKey, licenseDto));
    }

    @DeleteMapping("/{licenseKey}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteLicense(@PathVariable String licenseKey) {
        logger.info("Request received to delete license with key: {}", licenseKey);
        licenseService.deleteLicense(licenseKey);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{licenseKey}/renew")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<LicenseDto> renewLicense(@PathVariable String licenseKey) {
        LicenseDto renewedLicense = licenseService.renewLicense(licenseKey);
        return ResponseEntity.ok(renewedLicense);
    }

    @GetMapping("/{licenseKey}/devices")
    @PreAuthorize("hasAnyRole('ADMIN', 'COMPLIANCE_OFFICER')")
    public ResponseEntity<List<DeviceDto>> getAssignedDevices(@PathVariable String licenseKey) {
        logger.debug("Request received to fetch assigned devices for license key: {}", licenseKey);
        return ResponseEntity.ok(licenseService.getAssignedDevices(licenseKey));
    }


    @GetMapping("/{licenseKey}/assignments")
    @PreAuthorize("hasAnyRole('ADMIN','COMPLIANCE_OFFICER')")
    public ResponseEntity<List<AssignmentDto>> getAssignmentsForLicense(@PathVariable String licenseKey) {
        logger.debug("Request received to fetch assignments for license key: {}", licenseKey);
        return ResponseEntity.ok(licenseService.getAssignmentsByLicensesKey(licenseKey));
    }

    @GetMapping("/expiring")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<LicenseDto>> getExpiringLicenses(@RequestParam(defaultValue = "30") int days){
        return ResponseEntity.ok(licenseService.getExpiringLicenses(days));
    }


}
