package com.example.licenseTracker.service;

import com.example.licenseTracker.model.ActionType;
import com.example.licenseTracker.model.EntityType;

public interface AuditService {

    void logAction(EntityType entityType, String entityId, ActionType action, String details);
}