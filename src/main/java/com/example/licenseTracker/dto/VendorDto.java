package com.example.licenseTracker.dto;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class VendorDto {
    private Integer vendorId;
    private String vendorName;
    private String supportEmail;
}
