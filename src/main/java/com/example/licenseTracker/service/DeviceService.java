package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.DeviceDto;
import com.example.licenseTracker.dto.SoftwareVersionDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface DeviceService {
    Page<DeviceDto> getAllDevices(String search, Pageable pageable);
    DeviceDto getDeviceById(String id);
    DeviceDto saveDevice(DeviceDto deviceDto);
    DeviceDto updateDevice(String id, DeviceDto deviceDto);
    void deleteDevice(String id);
    List<SoftwareVersionDto> getSoftwareVersionsForDevice(String deviceId);
    void bulkUploadDevices(MultipartFile file);
}
