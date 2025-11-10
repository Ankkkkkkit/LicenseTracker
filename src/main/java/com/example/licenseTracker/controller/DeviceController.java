package com.example.licenseTracker.controller;

import com.example.licenseTracker.dto.DeviceDto;
import com.example.licenseTracker.dto.SoftwareVersionDto;
import com.example.licenseTracker.service.DeviceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/devices")
@PreAuthorize("hasAnyRole('ADMIN', 'NETWORK_ADMIN','OPERATIONS_MANAGER')") // Secure all endpoints in this controller
public class DeviceController {

    @Autowired
    private DeviceService deviceService;





    /**
     * Retrieves a paginated list of devices, with optional search.
     * Returns a structured map to ensure consistent JSON for the frontend.
     */
    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllDevices(@RequestParam(required = false) String search, Pageable pageable) {
        Page<DeviceDto> devicePage = deviceService.getAllDevices(search, pageable);

        Map<String, Object> response = new HashMap<>();
        response.put("content", devicePage.getContent());
        response.put("totalPages", devicePage.getTotalPages());

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/all")
    public ResponseEntity<List<DeviceDto>> getAllDevicesSimple() {
        return ResponseEntity.ok(deviceService.getAllDevices("", Pageable.unpaged()).getContent());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DeviceDto> getDeviceById(@PathVariable String id) {
        return ResponseEntity.ok(deviceService.getDeviceById(id));
    }

    @GetMapping("/{id}/software")
    public ResponseEntity<List<SoftwareVersionDto>> getSoftwareForDevice(@PathVariable String id) {
        return ResponseEntity.ok(deviceService.getSoftwareVersionsForDevice(id));
    }

    @PostMapping
    public ResponseEntity<DeviceDto> createDevice(@RequestBody DeviceDto deviceDto) {
        DeviceDto savedDevice = deviceService.saveDevice(deviceDto);
        return new ResponseEntity<>(savedDevice, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<DeviceDto> updateDevice(@PathVariable String id, @RequestBody DeviceDto deviceDto) {
        return ResponseEntity.ok(deviceService.updateDevice(id, deviceDto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDevice(@PathVariable String id) {
        deviceService.deleteDevice(id);
        return ResponseEntity.noContent().build();
    }


    @PostMapping("/bulk-upload")
    public ResponseEntity<Map<String, String>> bulkUploadDevices(@RequestParam("file") MultipartFile file) {
        deviceService.bulkUploadDevices(file);
        return ResponseEntity.ok(Map.of("message", "Devices imported successfully."));
    }
}
