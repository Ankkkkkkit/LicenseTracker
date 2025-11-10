package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.AssignmentDto;
import com.example.licenseTracker.dto.DeviceDto;
import com.example.licenseTracker.dto.LicenseDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface LicenseService {
    Page<LicenseDto> getAllLicenses(String filter, Pageable pageable);
    LicenseDto getLicenseByKey(String licenseKey);
    LicenseDto createLicense(LicenseDto licenseDto);
    LicenseDto updateLicense(String licenseKey, LicenseDto licenseDto);
    void deleteLicense(String licenseKey);
    List<DeviceDto> getAssignedDevices(String licenseKey);
    // Add this method signature to your LicenseService interface
    List<AssignmentDto> getAssignmentsByLicensesKey(String licenseKey);
    LicenseDto renewLicense(String licenseKey);

    List<LicenseDto> getExpiringLicenses(int days);
}
