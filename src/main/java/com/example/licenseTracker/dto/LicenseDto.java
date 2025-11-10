package com.example.licenseTracker.dto;

import com.example.licenseTracker.model.LicenseType;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class LicenseDto {
    private String licenseKey;
    private String softwareName;
    private Integer vendorId;
    private LocalDate validFrom;
    private LocalDate validTo;
    private LicenseType licenseType;
    private Integer maxUsage;
    private Long cost;
    private String notes;

    // Fields for display purposes, not required for forms
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String vendorName;
    private long usageCount;
}
