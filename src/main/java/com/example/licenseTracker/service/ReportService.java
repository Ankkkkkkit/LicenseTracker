package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.ReportDto;

import java.util.List;

public interface ReportService {
    List<ReportDto> generateReport(Integer vendorId, String softwareName, String location);
}