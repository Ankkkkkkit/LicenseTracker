package com.example.licenseTracker.mapper;

import com.example.licenseTracker.dto.AssignmentDto;
import com.example.licenseTracker.model.Assignment;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component
public class AssignmentMapper {

    public AssignmentDto toDto(Assignment assignment) {
        AssignmentDto dto=new AssignmentDto();
        dto.setAssignmentId(assignment.getAssignmentId());
        if (assignment.getDevice() != null) {
            dto.setDeviceId(assignment.getDevice().getDeviceId());
        }
        if (assignment.getLicense() != null) {
            dto.setLicenseKey(assignment.getLicense().getLicenseKey());
        }
        dto.setAssignedOn(assignment.getAssignedOn());
        return dto;
    }

    public Assignment toEntity(AssignmentDto dto) {
        Assignment assignment=new Assignment();
        // Device and License will be set in the service layer
        assignment.setAssignedOn(dto.getAssignedOn());
        return assignment;
    }
}
