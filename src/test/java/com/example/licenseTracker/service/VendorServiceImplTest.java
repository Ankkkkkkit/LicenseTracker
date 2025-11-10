package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.VendorDto;
import com.example.licenseTracker.exceptions.VendorNotFoundException;
import com.example.licenseTracker.mapper.VendorMapper;
import com.example.licenseTracker.model.Vendor;
import com.example.licenseTracker.repository.VendorRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import java.util.Optional;

import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Collections;
import java.util.List;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class VendorServiceImplTest {

    @Mock
    private VendorRepository vendorRepository;

    @Mock
    private VendorMapper vendorMapper;

    @InjectMocks
    private VendorServiceImpl vendorService;

    private Vendor vendor;
    private VendorDto vendorDto;

    @BeforeEach
    void setUp() {
        vendor = new Vendor();
        vendor.setVendorId(1);
        vendor.setVendorName("Test Vendor");
        vendor.setSupportEmail("support@test.com");

        vendorDto = new VendorDto();
        vendorDto.setVendorId(1);
        vendorDto.setVendorName("Test Vendor");
        vendorDto.setSupportEmail("support@test.com");
    }

    @Test
    void testGetAllVendors() {
        // Given
        when(vendorRepository.findAll()).thenReturn(Collections.singletonList(vendor));
        when(vendorMapper.toDto(any(Vendor.class))).thenReturn(vendorDto);

        // When
        List<VendorDto> result = vendorService.getAllVendors();

        // Then
        assertNotNull(result);
        assertEquals(1, result.size());
        assertEquals("Test Vendor", result.get(0).getVendorName());
        verify(vendorRepository, times(1)).findAll();
    }

    @Test
    void testGetVendorById_whenVendorExists() {
        // Given
        when(vendorRepository.findById(1)).thenReturn(Optional.of(vendor));
        when(vendorMapper.toDto(vendor)).thenReturn(vendorDto);

        // When
        VendorDto result = vendorService.getVendorById(1);

        // Then
        assertNotNull(result);
        assertEquals(vendorDto.getVendorId(), result.getVendorId());
        verify(vendorRepository, times(1)).findById(1);
    }

    @Test
    void testGetVendorById_whenVendorNotFound() {
        // Given
        when(vendorRepository.findById(anyInt())).thenReturn(Optional.empty());

        // When & Then
        assertThrows(VendorNotFoundException.class, () -> vendorService.getVendorById(99));
        verify(vendorRepository, times(1)).findById(99);
    }

    @Test
    void testSaveVendor() {
        // Given
        when(vendorMapper.toEntity(any(VendorDto.class))).thenReturn(vendor);
        when(vendorRepository.save(any(Vendor.class))).thenReturn(vendor);
        when(vendorMapper.toDto(any(Vendor.class))).thenReturn(vendorDto);

        // When
        VendorDto result = vendorService.saveVendor(new VendorDto());

        // Then
        assertNotNull(result);
        assertEquals(vendorDto.getVendorName(), result.getVendorName());
        verify(vendorRepository, times(1)).save(any(Vendor.class));
    }

    @Test
    void testUpdateVendor_whenVendorExists() {
        // Given
        VendorDto updatedDto = new VendorDto();
        updatedDto.setVendorName("Updated Vendor");
        updatedDto.setSupportEmail("updated@test.com");

        when(vendorRepository.findById(1)).thenReturn(Optional.of(vendor));
        when(vendorRepository.save(any(Vendor.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(vendorMapper.toDto(any(Vendor.class))).thenAnswer(invocation -> {
            Vendor savedVendor = invocation.getArgument(0);
            VendorDto dto = new VendorDto();
            dto.setVendorId(savedVendor.getVendorId());
            dto.setVendorName(savedVendor.getVendorName());
            dto.setSupportEmail(savedVendor.getSupportEmail());
            return dto;
        });

        // When
        VendorDto result = vendorService.updateVendor(1, updatedDto);

        // Then
        assertNotNull(result);
        assertEquals("Updated Vendor", result.getVendorName());
        assertEquals("updated@test.com", result.getSupportEmail());
        verify(vendorRepository, times(1)).findById(1);
        verify(vendorRepository, times(1)).save(any(Vendor.class));
    }

    @Test
    void testDeleteVendor_whenVendorExists() {
        // Given
        when(vendorRepository.existsById(1)).thenReturn(true);
        doNothing().when(vendorRepository).deleteById(1);

        // When
        vendorService.deleteVendor(1);

        // Then
        verify(vendorRepository, times(1)).existsById(1);
        verify(vendorRepository, times(1)).deleteById(1);
    }
}