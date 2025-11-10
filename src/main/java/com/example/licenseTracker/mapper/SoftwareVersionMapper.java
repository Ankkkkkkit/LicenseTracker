package com.example.licenseTracker.mapper;

import com.example.licenseTracker.dto.SoftwareVersionDto;
import com.example.licenseTracker.model.SoftwareVersion;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component
public class SoftwareVersionMapper {






    public SoftwareVersionDto toDto(SoftwareVersion softwareVersion) {

        SoftwareVersionDto dto=new SoftwareVersionDto();
        dto.setSvId(softwareVersion.getSvId());
        if (softwareVersion.getDevice() != null) {
            dto.setDeviceId(softwareVersion.getDevice().getDeviceId());
        }
        dto.setSoftwareName(softwareVersion.getSoftwareName());
        dto.setCurrentVersion(softwareVersion.getCurrentVersion());
        dto.setLatestVersion(softwareVersion.getLatestVersion());
        dto.setStatus(softwareVersion.getStatus());
        dto.setLastChecked(softwareVersion.getLastChecked());
        return dto;
    }

    public SoftwareVersion toEntity(SoftwareVersionDto dto) {

        SoftwareVersion softwareVersion=new SoftwareVersion();
        // Device will be set in the service layer
        softwareVersion.setSoftwareName(dto.getSoftwareName());
        softwareVersion.setCurrentVersion(dto.getCurrentVersion());
        softwareVersion.setLatestVersion(dto.getLatestVersion());
        softwareVersion.setStatus(dto.getStatus());
        softwareVersion.setLastChecked(dto.getLastChecked());
        return softwareVersion;
    }
}
