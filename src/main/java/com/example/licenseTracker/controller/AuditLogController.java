package com.example.licenseTracker.controller;

import com.example.licenseTracker.dto.AuditLogDto;
import com.example.licenseTracker.model.AuditLog;
import com.example.licenseTracker.repository.AuditLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/audit-logs")
@PreAuthorize("hasAnyRole('ADMIN','SECURITY_HEAD')")
public class AuditLogController {

    @Autowired
    private AuditLogRepository auditLogRepository;


    @GetMapping
    public ResponseEntity<List<AuditLogDto>> getAuditLogs(@RequestParam(required = false) String searchTerm) {
        Specification<AuditLog> spec = (root, query, cb) -> {
            if (searchTerm == null || searchTerm.isEmpty()) {
                return cb.conjunction();
            }
            return cb.like(root.get("entityId"), "%" + searchTerm + "%");
        };

        List<AuditLogDto> logs = auditLogRepository.findAll(spec).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
        return ResponseEntity.ok(logs);
    }

    private AuditLogDto mapToDto(AuditLog log) {
        AuditLogDto dto = new AuditLogDto();
        dto.setLogId(log.getLogId());
        dto.setEntityType(log.getEntityType().name());
        dto.setAction(log.getAction().name());
        dto.setEntityId(log.getEntityId());
        dto.setDetails(log.getDetails());
        dto.setTimestamp(log.getTimestamp());
        dto.setUserEmail(log.getUser().getEmail());
        return dto;
    }
}