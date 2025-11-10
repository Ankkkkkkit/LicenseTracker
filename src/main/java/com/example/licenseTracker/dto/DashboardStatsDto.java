package com.example.licenseTracker.dto;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class DashboardStatsDto {
    private long totalDevices;
    private long totalLicenses;
    private long devicesAtRisk;
    private long licensesExpiringSoon;
}