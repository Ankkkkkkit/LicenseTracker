package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.VendorDto;

import java.util.List;

public interface VendorService {
    List<VendorDto> getAllVendors();
    VendorDto getVendorById(Integer id);
    VendorDto saveVendor(VendorDto vendorDto);
    VendorDto updateVendor(Integer id, VendorDto vendorDto);
    void deleteVendor(Integer id);
}