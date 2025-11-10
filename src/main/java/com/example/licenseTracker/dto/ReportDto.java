package com.example.licenseTracker.dto;

import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ReportDto {
    private String licenseKey;
    private String deviceId;
    private String softwareName;
    private LocalDate expiryDate;
    private String vendorName;
    private String deviceLocation;
}