package com.example.licenseTracker.dto;

import com.example.licenseTracker.model.SoftwareStatus;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class SoftwareVersionDto {
    private Integer svId;
    private String deviceId;
    private String softwareName;
    private String currentVersion;
    private String latestVersion;
    private SoftwareStatus status;
    private LocalDate lastChecked;
}
