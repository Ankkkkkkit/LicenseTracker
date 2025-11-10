package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.LicenseDto;
import com.example.licenseTracker.exceptions.LicenseNotFoundException;
import com.example.licenseTracker.exceptions.VendorNotFoundException;
import com.example.licenseTracker.mapper.LicenseMapper;
import com.example.licenseTracker.model.*;
import com.example.licenseTracker.repository.LicenseRepository;
import com.example.licenseTracker.repository.VendorRepository;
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

import java.util.Collections;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class LicenseServiceImplTest {

    @Mock
    private LicenseRepository licenseRepository;

    @Mock
    private VendorRepository vendorRepository;

    @Mock
    private LicenseMapper licenseMapper;

    @Mock
    private AuditService auditService;

    @InjectMocks
    private LicenseServiceImpl licenseService;

    private License license;
    private LicenseDto licenseDto;
    private Vendor vendor;

    @BeforeEach
    void setUp() {
        vendor = new Vendor();
        vendor.setVendorId(1);
        vendor.setVendorName("Test Vendor");

        license = new License();
        license.setLicenseKey("KEY-123");
        license.setSoftwareName("Test Software");
        license.setVendor(vendor);

        licenseDto = new LicenseDto();
        licenseDto.setLicenseKey("KEY-123");
        licenseDto.setSoftwareName("Test Software");
        licenseDto.setVendorId(1);
    }

    @Test
    void getAllLicenses_Success() {
        // Given
        Pageable pageable = PageRequest.of(0, 10);
        Page<License> licensePage = new PageImpl<>(Collections.singletonList(license));
        when(licenseRepository.findAll(pageable)).thenReturn(licensePage);
        when(licenseMapper.toDto(any(License.class))).thenReturn(licenseDto);

        // When
        Page<LicenseDto> result = licenseService.getAllLicenses(null, pageable);

        // Then
        assertNotNull(result);
        assertEquals(1, result.getTotalElements());
        assertEquals("KEY-123", result.getContent().get(0).getLicenseKey());
        verify(licenseRepository, times(1)).findAll(pageable);
    }

    @Test
    void getLicenseByKey_WhenExists() {
        // Given
        when(licenseRepository.findById("KEY-123")).thenReturn(Optional.of(license));
        when(licenseMapper.toDto(license)).thenReturn(licenseDto);

        // When
        LicenseDto result = licenseService.getLicenseByKey("KEY-123");

        // Then
        assertNotNull(result);
        assertEquals("KEY-123", result.getLicenseKey());
    }

    @Test
    void getLicenseByKey_WhenNotFound() {
        // Given
        when(licenseRepository.findById("KEY-999")).thenReturn(Optional.empty());

        // When & Then
        assertThrows(LicenseNotFoundException.class, () -> licenseService.getLicenseByKey("KEY-999"));
    }

    @Test
    void createLicense_Success() {
        // Given
        when(vendorRepository.findById(1)).thenReturn(Optional.of(vendor));
        when(licenseMapper.toEntity(any(LicenseDto.class))).thenReturn(license);
        when(licenseRepository.save(any(License.class))).thenReturn(license);
        when(licenseMapper.toDto(any(License.class))).thenReturn(licenseDto);

        // When
        LicenseDto result = licenseService.createLicense(licenseDto);

        // Then
        assertNotNull(result);
        assertEquals("KEY-123", result.getLicenseKey());
        verify(licenseRepository, times(1)).save(any(License.class));
        verify(auditService, times(1)).logAction(eq(EntityType.LICENSE), eq("KEY-123"), eq(ActionType.CREATE), anyString());
    }

    @Test
    void createLicense_FailsWhenVendorNotFound() {
        // Given
        when(vendorRepository.findById(anyInt())).thenReturn(Optional.empty());

        // When & Then
        assertThrows(VendorNotFoundException.class, () -> licenseService.createLicense(licenseDto));
        verify(licenseRepository, never()).save(any());
    }

    @Test
    void deleteLicense_Success() {
        // Given
        when(licenseRepository.existsById("KEY-123")).thenReturn(true);
        doNothing().when(licenseRepository).deleteById("KEY-123");

        // When
        licenseService.deleteLicense("KEY-123");

        // Then
        verify(licenseRepository, times(1)).deleteById("KEY-123");
        verify(auditService, times(1)).logAction(EntityType.LICENSE, "KEY-123", ActionType.DELETE, "License deleted");
    }
}