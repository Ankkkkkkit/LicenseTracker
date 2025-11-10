package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.AssignmentDto;
import com.example.licenseTracker.dto.DeviceDto;

import com.example.licenseTracker.dto.LicenseDto;
import com.example.licenseTracker.exceptions.LicenseNotFoundException;
import com.example.licenseTracker.exceptions.ResourceNotFoundException;
import com.example.licenseTracker.exceptions.VendorNotFoundException;
import com.example.licenseTracker.mapper.AssignmentMapper;
import com.example.licenseTracker.mapper.DeviceMapper;
import com.example.licenseTracker.mapper.LicenseMapper;
import com.example.licenseTracker.model.Assignment;
import com.example.licenseTracker.model.License;
import com.example.licenseTracker.model.Vendor;
import com.example.licenseTracker.repository.AssignmentRepository;
import com.example.licenseTracker.repository.LicenseRepository;
import com.example.licenseTracker.repository.VendorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import com.example.licenseTracker.model.ActionType;
import com.example.licenseTracker.model.EntityType;


import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class LicenseServiceImpl implements LicenseService {

    @Autowired
    private LicenseRepository licenseRepository;
    @Autowired
    private VendorRepository vendorRepository;
    @Autowired
    private AssignmentRepository assignmentRepository;
    @Autowired
    private LicenseMapper licenseMapper;
    @Autowired
    private DeviceMapper deviceMapper;
    @Autowired
    private AssignmentMapper assignmentMapper;
    @Autowired
    private AuditService auditService;


    @Override
    public Page<LicenseDto> getAllLicenses(String filter, Pageable pageable) {
        if ("expiring_soon".equals(filter)) {
            LocalDate ninetyDaysFromNow = LocalDate.now().plusDays(90);
            return licenseRepository.findExpiringSoon(ninetyDaysFromNow, pageable).map(licenseMapper::toDto);
        }
        return licenseRepository.findAll(pageable).map(licenseMapper::toDto);
    }

    @Override
    public LicenseDto getLicenseByKey(String licenseKey) {
        return licenseRepository.findById(licenseKey)
                .map(licenseMapper::toDto)
                .orElseThrow(() -> new LicenseNotFoundException("License not found with key: " + licenseKey));
    }

    @Override
    public LicenseDto createLicense(LicenseDto licenseDto) {
        License license = licenseMapper.toEntity(licenseDto);
        if (licenseDto.getVendorId() != null) {
            Vendor vendor = vendorRepository.findById(licenseDto.getVendorId())
                    .orElseThrow(() -> new VendorNotFoundException("Vendor not found with id: " + licenseDto.getVendorId()));
            license.setVendor(vendor);
        }
        //return licenseMapper.toDto(licenseRepository.save(license));

        License savedLicense=licenseRepository.save(license);
        auditService.logAction(EntityType.LICENSE, savedLicense.getLicenseKey(), ActionType.CREATE,"License Created");
        return licenseMapper.toDto(savedLicense);
    }

    @Override
    public LicenseDto updateLicense(String licenseKey, LicenseDto licenseDto) {
        License existingLicense = licenseRepository.findById(licenseKey)
                .orElseThrow(() -> new LicenseNotFoundException("License not found with key: " + licenseKey));

        existingLicense.setSoftwareName(licenseDto.getSoftwareName());
        if (licenseDto.getVendorId() != null) {
            Vendor vendor = vendorRepository.findById(licenseDto.getVendorId())
                    .orElseThrow(() -> new VendorNotFoundException("Vendor not found with id: " + licenseDto.getVendorId()));
            existingLicense.setVendor(vendor);
        }
        existingLicense.setValidFrom(licenseDto.getValidFrom());
        existingLicense.setValidTo(licenseDto.getValidTo());
        existingLicense.setLicenseType(licenseDto.getLicenseType());
        existingLicense.setMaxUsage(licenseDto.getMaxUsage());
        existingLicense.setNotes(licenseDto.getNotes());

        License updatedLicense=licenseRepository.save(existingLicense);

        auditService.logAction(EntityType.LICENSE, updatedLicense.getLicenseKey(), ActionType.UPDATE, "License updated");

        return licenseMapper.toDto(updatedLicense);


        //return licenseMapper.toDto(licenseRepository.save(existingLicense));
    }

    @Override
    public void deleteLicense(String licenseKey) {
        if (!licenseRepository.existsById(licenseKey)) {
            throw new LicenseNotFoundException("License not found with key: " + licenseKey);
        }
        auditService.logAction(EntityType.LICENSE,licenseKey, ActionType.DELETE, "License deleted");
        licenseRepository.deleteById(licenseKey);
    }

    @Override
    public List<DeviceDto> getAssignedDevices(String licenseKey) {
        if (!licenseRepository.existsById(licenseKey)) {
            throw new LicenseNotFoundException("License not found with key: " + licenseKey);
        }
        List<Assignment> assignments = assignmentRepository.findByLicenseLicenseKey(licenseKey);
        return assignments.stream()
                .map(Assignment::getDevice)
                .map(deviceMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public LicenseDto renewLicense(String licenseKey) {
        License license = licenseRepository.findById(licenseKey)
                .orElseThrow(() -> new LicenseNotFoundException("License not found with key: " + licenseKey));

        if (license.getValidTo() != null) {
            license.setValidTo(license.getValidTo().plusYears(1));
        }


        return licenseMapper.toDto(licenseRepository.save(license));
    }


    @Override
    public List<AssignmentDto> getAssignmentsByLicensesKey(String licenseKey) {
        return assignmentRepository.findByLicenseLicenseKey(licenseKey).stream()
                .map(assignmentMapper::toDto)
                .collect(Collectors.toList());
    }

    public List<LicenseDto> getExpiringLicenses(int days){
        LocalDate today=LocalDate.now();
        LocalDate futureDate=today.plusDays(days);
        return licenseRepository.findByValidToBetween(today,futureDate).stream()
                .map(licenseMapper::toDto)
                .collect(Collectors.toList());
    }
}
