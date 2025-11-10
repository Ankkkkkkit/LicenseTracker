package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.AssignmentDto;
import com.example.licenseTracker.dto.AssignmentRequestDTO;

import java.util.List;

public interface AssignmentService {
    AssignmentDto createAssignment(AssignmentRequestDTO assignmenRequestDTO) throws IllegalStateException;
    void deleteAssignment(Integer id);
    List<AssignmentDto> getAssignmentsByDeviceId(String deviceId);
}
