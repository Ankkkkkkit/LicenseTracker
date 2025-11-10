package com.example.licenseTracker.service;

import com.example.licenseTracker.model.ActionType;
import com.example.licenseTracker.model.AuditLog;
import com.example.licenseTracker.model.EntityType;
import com.example.licenseTracker.repository.AuditLogRepository;
import com.example.licenseTracker.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
public class AuditServiceImpl implements AuditService {

    @Autowired
    private AuditLogRepository auditLogRepository;
    @Autowired
    private UserRepository userRepository;



    @Override
    public void logAction(EntityType entityType, String entityId, ActionType action, String details) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        userRepository.findByEmail(email).ifPresent(user -> {
            AuditLog log = new AuditLog();
            log.setUser(user);
            log.setEntityType(entityType);
            log.setEntityId(entityId);
            log.setAction(action);
            log.setDetails(details);
            auditLogRepository.save(log);
        });
    }
}