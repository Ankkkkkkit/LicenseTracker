package com.example.licenseTracker.mapper;

import com.example.licenseTracker.dto.VendorDto;
import com.example.licenseTracker.model.Vendor;

import org.springframework.stereotype.Component;

@Component
public class VendorMapper {






    public VendorDto toDto(Vendor vendor) {
        VendorDto dto=new VendorDto();
        dto.setVendorId(vendor.getVendorId());
        dto.setVendorName(vendor.getVendorName());
        dto.setSupportEmail(vendor.getSupportEmail());
        return dto;
    }

    public Vendor toEntity(VendorDto dto) {
        Vendor vendor=new Vendor();
        vendor.setVendorId(dto.getVendorId());
        vendor.setVendorName(dto.getVendorName());
        vendor.setSupportEmail(dto.getSupportEmail());
        return vendor;
    }
}
