package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.AssignmentDto;
import com.example.licenseTracker.dto.AssignmentRequestDTO;
import com.example.licenseTracker.exceptions.*;
import com.example.licenseTracker.mapper.AssignmentMapper;
import com.example.licenseTracker.model.*;
import com.example.licenseTracker.repository.AssignmentRepository;
import com.example.licenseTracker.repository.DeviceRepository;
import com.example.licenseTracker.repository.LicenseRepository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AssignmentServiceImpl implements AssignmentService {

    private static final Logger logger = LoggerFactory.getLogger(AssignmentServiceImpl.class);

    @Autowired
    private AssignmentRepository assignmentRepository;
    @Autowired
    private DeviceRepository deviceRepository;
    @Autowired
    private  LicenseRepository licenseRepository;
    @Autowired
    private  AssignmentMapper assignmentMapper;
    @Autowired
    private  AuditService auditService;


    private Assignment assignment;




    @Override
    public AssignmentDto createAssignment(AssignmentRequestDTO assignmentRequestDTO){
        logger.info("Attempting to create assignment for device ID: {} and license key: {}", assignmentRequestDTO.getDeviceId(), assignmentRequestDTO.getLicenseKey());
        Device device = deviceRepository.findById(assignmentRequestDTO.getDeviceId())
                .orElseThrow(() -> new DeviceNotFoundException("Device not found with id: " + assignmentRequestDTO.getDeviceId()));
        logger.debug("Device found: {}", device.getDeviceId());
        License license = licenseRepository.findById(assignmentRequestDTO.getLicenseKey())
                .orElseThrow(() -> new LicenseNotFoundException("License not found with key: " + assignmentRequestDTO.getLicenseKey()));
        logger.debug("License found: {}", license.getLicenseKey());
        //check same software for license and device
        boolean softwareMatch=device.getSoftwareVersions().stream().anyMatch(sv->sv.getSoftwareName().equalsIgnoreCase(license.getSoftwareName()));
        if (!softwareMatch) {
            //TO-DO EXCEPTION HANDLING
            throw new SoftwareMismatchException("Device does not have the required software ('" + license.getSoftwareName() + "') installed to assign this license.");
        }

        // Check if the license is over-assigned
        if (license.getMaxUsage() != null) {
            long currentUsage = assignmentRepository.countByLicenseLicenseKey(license.getLicenseKey());
            if (currentUsage >= license.getMaxUsage()) {
                throw new MaxUsageException("License " + license.getLicenseKey() + " has reached its maximum usage limit.");
            }
            logger.debug("License usage check passed. Current usage: {}/{}", currentUsage, license.getMaxUsage());
        }

        Assignment assignment = new Assignment();
        assignment.setDevice(device);
        assignment.setLicense(license);
        assignment.setAssignedOn(assignmentRequestDTO.getAssignedOn());
        logger.debug("Assignment object created. Saving to repository.");
        Assignment savedAssignment = assignmentRepository.save(assignment);

        // --- Auditing Logic ---
        try {
            String details;
            if (license.getValidTo().isBefore(LocalDate.now())) {
                details = "{\"status\": \"Expired at time of assignment\"}";
            } else {
                logger.debug("License is active at assignment time.");
                details = "{\"status\": \"Active at time of assignment\"}";
            }
            auditService.logAction(EntityType.ASSIGNMENT, savedAssignment.getAssignmentId().toString(), ActionType.ASSIGN, details);
            logger.info("Audit log created for assignment ID: {}", savedAssignment.getAssignmentId());
        } catch (Exception e) {
            // Log the error but do not fail the main assignment operation
            logger.error("Failed to create audit log for assignment {}: {}", savedAssignment.getAssignmentId(), e.getMessage());
        }
        logger.info("Assignment created successfully with ID: {}", savedAssignment.getAssignmentId());
        return assignmentMapper.toDto(savedAssignment);
    }

    @Override
    public void deleteAssignment(Integer id) {
        logger.info("Attempting to delete assignment with ID: {}", id);
        if (!assignmentRepository.existsById(id)) {
            logger.warn("Assignment with ID {} not found for deletion.", id);
            throw new AssignmentNotFoundException("Assignment not found with id: " + id);
        }
        assignmentRepository.deleteById(id);
        logger.info("Assignment with ID {} deleted successfully.", id);
    }

    @Override
    public List<AssignmentDto> getAssignmentsByDeviceId(String deviceId) {
        logger.debug("Fetching assignments for device ID: {}", deviceId);
        return assignmentRepository.findByDeviceDeviceId(deviceId).stream()
                .map(assignmentMapper::toDto)
                .collect(Collectors.toList());
    }
}