package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.DeviceDto;
import com.example.licenseTracker.exceptions.DeviceNotFoundException;
import com.example.licenseTracker.mapper.DeviceMapper;
import com.example.licenseTracker.model.ActionType;
import com.example.licenseTracker.model.Device;
import com.example.licenseTracker.model.EntityType;
import com.example.licenseTracker.model.Status;
import com.example.licenseTracker.repository.DeviceRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class DeviceServiceImplTest {

    @Mock
    private DeviceRepository deviceRepository;

    @Mock
    private DeviceMapper deviceMapper;

    @Mock
    private AuditService auditService;

    @InjectMocks
    private DeviceServiceImpl deviceService;

    private Device device;
    private DeviceDto deviceDto;

    @BeforeEach
    void setUp() {
        device = new Device();
        device.setDeviceId("DEV-001");
        device.setType("Laptop");
        device.setStatus(Status.ACTIVE);
        device.setAssignments(new ArrayList<>());

        deviceDto = new DeviceDto();
        deviceDto.setDeviceId("DEV-001");
        deviceDto.setType("Laptop");
        deviceDto.setStatus(Status.ACTIVE);
    }

    @Test
    void testGetAllDevices() {
        // Given
        Pageable pageable = PageRequest.of(0, 10);
        Page<Device> devicePage = new PageImpl<>(Collections.singletonList(device));
        when(deviceRepository.searchAllFields(anyString(), any(Pageable.class))).thenReturn(devicePage);
        when(deviceMapper.toDto(any(Device.class))).thenReturn(deviceDto);

        // When
        Page<DeviceDto> result = deviceService.getAllDevices("", pageable);

        // Then
        assertNotNull(result);
        assertEquals(1, result.getTotalElements());
        assertEquals("DEV-001", result.getContent().get(0).getDeviceId());
        verify(deviceRepository, times(1)).searchAllFields("", pageable);
    }

    @Test
    void testGetDeviceById_whenDeviceExists() {
        // Given
        when(deviceRepository.findById("DEV-001")).thenReturn(Optional.of(device));
        when(deviceMapper.toDto(device)).thenReturn(deviceDto);

        // When
        DeviceDto result = deviceService.getDeviceById("DEV-001");

        // Then
        assertNotNull(result);
        assertEquals("DEV-001", result.getDeviceId());
        verify(deviceRepository, times(1)).findById("DEV-001");
    }

    @Test
    void testGetDeviceById_whenDeviceNotFound() {
        // Given
        when(deviceRepository.findById(anyString())).thenReturn(Optional.empty());

        // When & Then
        assertThrows(DeviceNotFoundException.class, () -> deviceService.getDeviceById("DEV-999"));
    }

    @Test
    void testSaveDevice() {
        // Given
        when(deviceMapper.toEntity(any(DeviceDto.class))).thenReturn(device);
        when(deviceRepository.save(any(Device.class))).thenReturn(device);
        when(deviceMapper.toDto(any(Device.class))).thenReturn(deviceDto);
        doNothing().when(auditService).logAction(any(EntityType.class), anyString(), any(ActionType.class), anyString());

        // When
        DeviceDto result = deviceService.saveDevice(new DeviceDto());

        // Then
        assertNotNull(result);
        assertEquals("DEV-001", result.getDeviceId());
        verify(deviceRepository, times(1)).save(any(Device.class));
        verify(auditService, times(1)).logAction(EntityType.DEVICE, "DEV-001", ActionType.CREATE, "Device Created");
    }

    @Test
    void testUpdateDevice_statusNotChangedToDecommissioned() {
        // Given
        DeviceDto updatedDto = new DeviceDto();
        updatedDto.setType("Desktop");
        updatedDto.setStatus(Status.ACTIVE);

        when(deviceRepository.findById("DEV-001")).thenReturn(Optional.of(device));
        when(deviceRepository.save(any(Device.class))).thenReturn(device);
        when(deviceMapper.toDto(any(Device.class))).thenReturn(deviceDto);

        // When
        deviceService.updateDevice("DEV-001", updatedDto);

        // Then
        verify(deviceRepository, times(1)).findById("DEV-001");
        verify(deviceRepository, times(1)).save(any(Device.class)); // Only one save
        verify(auditService, times(1)).logAction(EntityType.DEVICE, "DEV-001", ActionType.UPDATE, "Device updated");
    }

    @Test
    void testUpdateDevice_statusChangedToDecommissioned() {
        // Given
        DeviceDto updatedDto = new DeviceDto();
        updatedDto.setType("Desktop");
        updatedDto.setStatus(Status.DECOMMISSIONED);

        // The device that will be returned after the first save
        Device savedDevice = new Device();
        savedDevice.setDeviceId("DEV-001");
        savedDevice.setStatus(Status.DECOMMISSIONED);
        savedDevice.setAssignments(new ArrayList<>()); // Important for the logic

        when(deviceRepository.findById("DEV-001")).thenReturn(Optional.of(device));
        when(deviceRepository.save(any(Device.class))).thenReturn(savedDevice);
        when(deviceMapper.toDto(any(Device.class))).thenReturn(deviceDto);

        // When
        deviceService.updateDevice("DEV-001", updatedDto);

        // Then
        verify(deviceRepository, times(1)).findById("DEV-001");
        verify(deviceRepository, times(2)).save(any(Device.class)); // Should be called twice
        verify(auditService, times(1)).logAction(EntityType.DEVICE, "DEV-001", ActionType.UPDATE, "Device updated");
    }

    @Test
    void testDeleteDevice() {
        // Given
        when(deviceRepository.existsById("DEV-001")).thenReturn(true);
        doNothing().when(deviceRepository).deleteById("DEV-001");

        // When
        deviceService.deleteDevice("DEV-001");

        // Then
        verify(deviceRepository, times(1)).existsById("DEV-001");
        verify(deviceRepository, times(1)).deleteById("DEV-001");
        verify(auditService, times(1)).logAction(EntityType.DEVICE, "DEV-001", ActionType.DELETE, "Device deleted");
    }
}