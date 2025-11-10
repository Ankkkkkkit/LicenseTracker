package com.example.licenseTracker.controller;

import com.example.licenseTracker.dto.ReportDto;
import com.example.licenseTracker.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
@PreAuthorize("hasAnyRole('ADMIN','IT_AUDITOR','COMPLIANCE_OFFICER')")
public class ReportController {

    @Autowired
    private ReportService reportService;



    @GetMapping
    public ResponseEntity<List<ReportDto>> getReport(
            @RequestParam(required = false) Integer vendorId,
            @RequestParam(required = false) String softwareName,
            @RequestParam(required = false) String location) {
        return ResponseEntity.ok(reportService.generateReport(vendorId, softwareName, location));
    }
}