package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.DeviceDto;

import com.example.licenseTracker.dto.SoftwareVersionDto;
import com.example.licenseTracker.exceptions.CSVFileParsingFailedException;
import com.example.licenseTracker.exceptions.DeviceNotFoundException;
import com.example.licenseTracker.exceptions.InvalidCSVFile;
import com.example.licenseTracker.mapper.DeviceMapper;
import com.example.licenseTracker.mapper.SoftwareVersionMapper;
import com.example.licenseTracker.model.Device;
import com.example.licenseTracker.repository.AssignmentRepository;
import com.example.licenseTracker.repository.DeviceRepository;
import com.example.licenseTracker.repository.SoftwareVersionRepository;
import com.opencsv.bean.CsvToBean;
import com.opencsv.bean.CsvToBeanBuilder;
import org.apache.commons.io.input.BOMInputStream;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import com.example.licenseTracker.model.Status;
import com.example.licenseTracker.model.ActionType;
import com.example.licenseTracker.model.EntityType;
import org.springframework.web.multipart.MultipartFile;


import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DeviceServiceImpl implements DeviceService {

    @Autowired
    private DeviceRepository deviceRepository;
    @Autowired
    private SoftwareVersionRepository softwareVersionRepository;
    @Autowired
    private DeviceMapper deviceMapper;
    @Autowired
    private SoftwareVersionMapper softwareVersionMapper;
    @Autowired
    private AssignmentRepository assignmentRepository;
    @Autowired
    private AuditService auditService;


    @Override
    public Page<DeviceDto> getAllDevices(String search, Pageable pageable) {
//        Page<Device> devicePage;
//        if (search != null && !search.isEmpty()) {
//            devicePage = deviceRepository.findByDeviceIdContainingIgnoreCaseOrIpAddressContainingIgnoreCaseOrLocationContainingIgnoreCase(search, pageable);
//        } else {
//            devicePage = deviceRepository.findAll(pageable);
//        }
        String searchTerm = (search == null) ? "" : search;
        Page<Device> devicePage = deviceRepository.searchAllFields(searchTerm, pageable);
        return devicePage.map(deviceMapper::toDto);
    }

    @Override
    public DeviceDto getDeviceById(String id) {
        return deviceRepository.findById(id)
                .map(deviceMapper::toDto)
                .orElseThrow(() -> new DeviceNotFoundException("Device not found with id: " + id));
    }

    @Override
    public DeviceDto saveDevice(DeviceDto deviceDto) {
        Device device = deviceMapper.toEntity(deviceDto);
        Device savedDevice = deviceRepository.save(device);
        auditService.logAction(EntityType.DEVICE, savedDevice.getDeviceId(), ActionType.CREATE, "Device Created");
        return deviceMapper.toDto(savedDevice);
    }

    @Override
    public DeviceDto updateDevice(String id, DeviceDto deviceDto) {
        Device existingDevice = deviceRepository.findById(id)
                .orElseThrow(() -> new DeviceNotFoundException("Device not found with id: " + id));

        Status oldStatus=existingDevice.getStatus();
        existingDevice.setType(deviceDto.getType());
        existingDevice.setIpAddress(deviceDto.getIpAddress());
        existingDevice.setLocation(deviceDto.getLocation());
        existingDevice.setModel(deviceDto.getModel());
        existingDevice.setStatus(deviceDto.getStatus());

        Device updatedDevice = deviceRepository.save(existingDevice);
        if(updatedDevice.getStatus()==Status.DECOMMISSIONED&&oldStatus!=Status.DECOMMISSIONED){
            updatedDevice.getAssignments().clear();
            deviceRepository.save(updatedDevice);
        }
        auditService.logAction(EntityType.DEVICE, updatedDevice.getDeviceId(), ActionType.UPDATE, "Device updated");

        return deviceMapper.toDto(updatedDevice);
    }

    @Override
    public void deleteDevice(String id) {
        if (!deviceRepository.existsById(id)) {
            throw new DeviceNotFoundException("Device not found with id: " + id);
        }
        auditService.logAction(EntityType.DEVICE,id, ActionType.DELETE, "Device deleted");
        deviceRepository.deleteById(id);
    }

    @Override
    public List<SoftwareVersionDto> getSoftwareVersionsForDevice(String deviceId) {
        if (!deviceRepository.existsById(deviceId)) {
            throw new DeviceNotFoundException("Device not found with id: " + deviceId);
        }
        return softwareVersionRepository.findByDeviceDeviceId(deviceId).stream()
                .map(softwareVersionMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public void bulkUploadDevices(MultipartFile file) {
        if (file.isEmpty()) {
            throw new InvalidCSVFile("Uploaded file is empty.");
        }

        // --- FIX: Use BOMInputStream to handle potential hidden characters ---
        try (BufferedReader reader = new BufferedReader(new InputStreamReader(new BOMInputStream(file.getInputStream())))) {

            CsvToBean<DeviceDto> csvToBean = new CsvToBeanBuilder<DeviceDto>(reader)
                    .withType(DeviceDto.class)
                    .withIgnoreLeadingWhiteSpace(true)
                    .withIgnoreEmptyLine(true)
                    .withSeparator(',')
                    .build();

            List<DeviceDto> deviceDtos = csvToBean.parse();

            // Your existing validation and mapping logic remains the same
            List<Device> devices = deviceDtos.stream()
                    .map(dto -> {
                        if (dto.getDeviceId() != null) dto.setDeviceId(dto.getDeviceId().trim());
                        if (dto.getType() != null) dto.setType(dto.getType().trim());
                        if (dto.getIpAddress() != null) dto.setIpAddress(dto.getIpAddress().trim());
                        if (dto.getLocation() != null) dto.setLocation(dto.getLocation().trim());
                        if (dto.getModel() != null) dto.setModel(dto.getModel().trim());
                        return dto;
                    })
                    .filter(dto -> dto.getDeviceId() != null && !dto.getDeviceId().isEmpty())
                    .peek(dto -> {
                        if (dto.getStatus() == null) dto.setStatus(Status.ACTIVE);
                    })
                    .map(deviceMapper::toEntity)
                    .collect(Collectors.toList());

            if (devices.isEmpty()) {
                throw new InvalidCSVFile("No valid devices found in CSV file. Ensure the deviceId column has values and is mapped correctly.");
            }

            deviceRepository.saveAll(devices);

            auditService.logAction(EntityType.DEVICE, "BULK_UPLOAD", ActionType.CREATE,
                    "Bulk uploaded " + devices.size() + " devices");

        } catch (Exception e) {
            throw new CSVFileParsingFailedException("Failed to parse and store CSV data: " + e.getMessage());
        }
    }
}
