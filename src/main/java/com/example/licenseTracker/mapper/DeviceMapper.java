package com.example.licenseTracker.mapper;

import com.example.licenseTracker.dto.DeviceDto;
import com.example.licenseTracker.model.Device;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component
public class DeviceMapper {






    public DeviceDto toDto(Device device) {

        DeviceDto dto=new DeviceDto();
        dto.setDeviceId(device.getDeviceId());
        dto.setType(device.getType());
        dto.setIpAddress(device.getIpAddress());
        dto.setLocation(device.getLocation());
        dto.setModel(device.getModel());
        dto.setStatus(device.getStatus());
        dto.setCreatedAt(device.getCreatedAt());
        return dto;
    }

    public Device toEntity(DeviceDto dto) {

        Device device=new Device();
        device.setDeviceId(dto.getDeviceId());
        device.setType(dto.getType());
        device.setIpAddress(dto.getIpAddress());
        device.setLocation(dto.getLocation());
        device.setModel(dto.getModel());
        device.setStatus(dto.getStatus());
        // createdAt is handled by the database
        return device;
    }
}
