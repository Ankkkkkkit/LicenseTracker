package com.example.licenseTracker.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class AuditLogDto {
    private Long logId;
    private String userEmail;
    private String entityType;
    private String entityId;
    private String action;
    private LocalDateTime timestamp;
    private String details;
}