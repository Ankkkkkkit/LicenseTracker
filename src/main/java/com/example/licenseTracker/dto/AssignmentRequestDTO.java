package com.example.licenseTracker.dto;

import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class AssignmentRequestDTO {
    private String deviceId;
    private String licenseKey;
    private LocalDate assignedOn;
}