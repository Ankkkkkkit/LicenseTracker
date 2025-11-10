package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.SoftwareVersionDto;

import com.example.licenseTracker.exceptions.DeviceNotFoundException;
import com.example.licenseTracker.exceptions.ResourceNotFoundException;
import com.example.licenseTracker.exceptions.SoftwareVersionNotFoundException;
import com.example.licenseTracker.mapper.SoftwareVersionMapper;
import com.example.licenseTracker.model.Device;
import com.example.licenseTracker.model.SoftwareVersion;
import com.example.licenseTracker.repository.DeviceRepository;
import com.example.licenseTracker.repository.SoftwareVersionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class SoftwareVersionServiceImpl implements SoftwareVersionService {

    @Autowired
    private SoftwareVersionRepository softwareVersionRepository;
    @Autowired
    private DeviceRepository deviceRepository;
    @Autowired
    private SoftwareVersionMapper softwareVersionMapper;



    @Override
    public SoftwareVersionDto createSoftwareVersion(SoftwareVersionDto softwareVersionDto) {
        SoftwareVersion softwareVersion = softwareVersionMapper.toEntity(softwareVersionDto);
        Device device = deviceRepository.findById(softwareVersionDto.getDeviceId())
                .orElseThrow(() -> new DeviceNotFoundException("Device not found with id: " + softwareVersionDto.getDeviceId()));
        softwareVersion.setDevice(device);
        return softwareVersionMapper.toDto(softwareVersionRepository.save(softwareVersion));
    }

    @Override
    public SoftwareVersionDto updateSoftwareVersion(Integer svId, SoftwareVersionDto softwareVersionDto) {
        SoftwareVersion existingSoftware = softwareVersionRepository.findById(svId)
                .orElseThrow(() -> new SoftwareVersionNotFoundException("SoftwareVersion not found with id: " + svId));

        // Update fields
        existingSoftware.setSoftwareName(softwareVersionDto.getSoftwareName());
        existingSoftware.setCurrentVersion(softwareVersionDto.getCurrentVersion());
        existingSoftware.setLatestVersion(softwareVersionDto.getLatestVersion());
        existingSoftware.setStatus(softwareVersionDto.getStatus());
        existingSoftware.setLastChecked(softwareVersionDto.getLastChecked());

        return softwareVersionMapper.toDto(softwareVersionRepository.save(existingSoftware));
    }

    @Override
    public void deleteSoftwareVersion(Integer svId) {
        if (!softwareVersionRepository.existsById(svId)) {
            throw new SoftwareVersionNotFoundException("SoftwareVersion not found with id: " + svId);
        }
        softwareVersionRepository.deleteById(svId);
    }
}
