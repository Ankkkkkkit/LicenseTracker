package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.SoftwareVersionDto;

public interface SoftwareVersionService {
    SoftwareVersionDto createSoftwareVersion(SoftwareVersionDto softwareVersionDto);
    SoftwareVersionDto updateSoftwareVersion(Integer svId, SoftwareVersionDto softwareVersionDto);
    void deleteSoftwareVersion(Integer svId);
}
