package com.example.licenseTracker.controller;

import com.example.licenseTracker.dto.SoftwareVersionDto;
import com.example.licenseTracker.service.SoftwareVersionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/software")
@PreAuthorize("hasAnyRole('ADMIN', 'NETWORK_ENGINEER')")
public class SoftwareVersionController {

    @Autowired
    private SoftwareVersionService softwareVersionService;



    @PostMapping
    public ResponseEntity<SoftwareVersionDto> createSoftwareVersion(@RequestBody SoftwareVersionDto softwareVersionDto) {
        SoftwareVersionDto createdSoftware = softwareVersionService.createSoftwareVersion(softwareVersionDto);
        return new ResponseEntity<>(createdSoftware, HttpStatus.CREATED);
    }

    @PutMapping("/{svId}")
    public ResponseEntity<SoftwareVersionDto> updateSoftwareVersion(@PathVariable Integer svId, @RequestBody SoftwareVersionDto softwareVersionDto) {
        return ResponseEntity.ok(softwareVersionService.updateSoftwareVersion(svId, softwareVersionDto));
    }

    @DeleteMapping("/{svId}")
    public ResponseEntity<Void> deleteSoftwareVersion(@PathVariable Integer svId) {
        softwareVersionService.deleteSoftwareVersion(svId);
        return ResponseEntity.noContent().build();
    }
}
