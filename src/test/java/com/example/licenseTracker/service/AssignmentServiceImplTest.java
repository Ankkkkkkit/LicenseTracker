package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.AssignmentDto;
import com.example.licenseTracker.dto.AssignmentRequestDTO;
import com.example.licenseTracker.exceptions.*;
import com.example.licenseTracker.mapper.AssignmentMapper;
import com.example.licenseTracker.model.*;
import com.example.licenseTracker.repository.AssignmentRepository;
import com.example.licenseTracker.repository.DeviceRepository;
import com.example.licenseTracker.repository.LicenseRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AssignmentServiceImplTest {

    @Mock
    private AssignmentRepository assignmentRepository;

    @Mock
    private DeviceRepository deviceRepository;

    @Mock
    private LicenseRepository licenseRepository;

    @Mock
    private AssignmentMapper assignmentMapper;

    @Mock
    private AuditService auditService;

    @InjectMocks
    private AssignmentServiceImpl assignmentService;

    private Device device;
    private License license;
    private Assignment assignment;
    private AssignmentRequestDTO assignmentRequestDTO;

    @BeforeEach
    void setUp() {
        SoftwareVersion softwareVersion = new SoftwareVersion();
        softwareVersion.setSoftwareName("Test Software");

        device = new Device();
        device.setDeviceId("DEV-001");
        device.setStatus(Status.ACTIVE);
        device.setSoftwareVersions(Collections.singletonList(softwareVersion));

        license = new License();
        license.setLicenseKey("LICENSE-KEY-123");
        license.setSoftwareName("Test Software");
        license.setMaxUsage(5);
        license.setAssignments(new ArrayList<>());
        license.setValidTo(LocalDate.now().plusYears(1));

        assignmentRequestDTO = new AssignmentRequestDTO();
        assignmentRequestDTO.setDeviceId("DEV-001");
        assignmentRequestDTO.setLicenseKey("LICENSE-KEY-123");
        assignmentRequestDTO.setAssignedOn(LocalDate.now());

        assignment = new Assignment();
        assignment.setAssignmentId(1);
        assignment.setDevice(device);
        assignment.setLicense(license);
        assignment.setAssignedOn(LocalDate.now());
    }

    @Test
    void createAssignment_Success() {
        // Given
        when(deviceRepository.findById("DEV-001")).thenReturn(Optional.of(device));
        when(licenseRepository.findById("LICENSE-KEY-123")).thenReturn(Optional.of(license));
        when(assignmentRepository.countByLicenseLicenseKey(anyString())).thenReturn(0L);
        when(assignmentRepository.save(any(Assignment.class))).thenReturn(assignment);

        AssignmentDto expectedDto = new AssignmentDto();
        when(assignmentMapper.toDto(any(Assignment.class))).thenReturn(expectedDto);

        // When
        AssignmentDto result = assignmentService.createAssignment(assignmentRequestDTO);

        // Then
        assertNotNull(result);
        verify(assignmentRepository, times(1)).save(any(Assignment.class));
        verify(auditService, times(1)).logAction(
                eq(EntityType.ASSIGNMENT), eq("1"), eq(ActionType.ASSIGN), anyString()
        );
    }

    @Test
    void createAssignment_FailsWhenDeviceNotFound() {
        // Given
        when(deviceRepository.findById("DEV-001")).thenReturn(Optional.empty());

        // When & Then
        assertThrows(DeviceNotFoundException.class, () -> assignmentService.createAssignment(assignmentRequestDTO));
        verify(licenseRepository, never()).findById(anyString());
    }

    @Test
    void createAssignment_FailsWhenLicenseNotFound() {
        // Given
        when(deviceRepository.findById("DEV-001")).thenReturn(Optional.of(device));
        when(licenseRepository.findById("LICENSE-KEY-123")).thenReturn(Optional.empty());

        // When & Then
        assertThrows(LicenseNotFoundException.class, () -> assignmentService.createAssignment(assignmentRequestDTO));
        verify(assignmentRepository, never()).save(any());
    }

    @Test
    void createAssignment_FailsWhenSoftwareMismatch() {
        // Given
        license.setSoftwareName("Wrong Software");
        when(deviceRepository.findById("DEV-001")).thenReturn(Optional.of(device));
        when(licenseRepository.findById("LICENSE-KEY-123")).thenReturn(Optional.of(license));

        // When & Then
        assertThrows(SoftwareMismatchException.class, () -> assignmentService.createAssignment(assignmentRequestDTO));
        verify(assignmentRepository, never()).save(any());
    }

    @Test
    void createAssignment_FailsWhenLicenseAtFullCapacity() {
        // Given
        when(deviceRepository.findById("DEV-001")).thenReturn(Optional.of(device));
        when(licenseRepository.findById("LICENSE-KEY-123")).thenReturn(Optional.of(license));
        when(assignmentRepository.countByLicenseLicenseKey("LICENSE-KEY-123")).thenReturn(5L); // License maxUsage is 5

        // When & Then
        assertThrows(MaxUsageException.class, () -> assignmentService.createAssignment(assignmentRequestDTO));
        verify(assignmentRepository, never()).save(any());
    }

    @Test
    void deleteAssignment_Success() {
        // Given
        when(assignmentRepository.existsById(1)).thenReturn(true);
        doNothing().when(assignmentRepository).deleteById(1);

        // When
        assignmentService.deleteAssignment(1);

        // Then
        verify(assignmentRepository, times(1)).deleteById(1);
    }

    @Test
    void deleteAssignment_FailsWhenNotFound() {
        // Given
        when(assignmentRepository.existsById(99)).thenReturn(false);

        // When & Then
        assertThrows(AssignmentNotFoundException.class, () -> assignmentService.deleteAssignment(99));
        verify(assignmentRepository, never()).deleteById(anyInt());
    }
}