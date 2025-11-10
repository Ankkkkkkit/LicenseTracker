package com.example.licenseTracker.ai;

import com.example.licenseTracker.dto.DeviceDto;
import com.example.licenseTracker.dto.LicenseDto;
import com.example.licenseTracker.service.DeviceService;
import com.example.licenseTracker.service.LicenseService;
import dev.langchain4j.agent.tool.Tool;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
@Slf4j
public class LicenseTrackerTools {

    private final DeviceService deviceService;
    private final LicenseService licenseService;

    @Tool("gets a summary of all registered devices in the system")
    public String getDeviceSummary() {
        log.info("AI Tool: Executing getDeviceSummary");
        try {
            Page<DeviceDto> devicesPage = deviceService.getAllDevices("", PageRequest.of(0, 100));
            long totalDevices = devicesPage.getTotalElements();
            if (totalDevices == 0) {
                return "There are no devices registered in the system.";
            }

            long activeDevices = devicesPage.getContent().stream()
                    .filter(d -> "ACTIVE".equalsIgnoreCase(String.valueOf(d.getStatus())))
                    .count();

            return String.format(
                    "There are a total of %d devices in the system. %d of them are currently ACTIVE.",
                    totalDevices,
                    activeDevices
            );
        } catch (Exception e) {
            log.error("AI Tool: Error fetching device summary", e);
            return "Sorry, I encountered an error while fetching the device summary.";
        }
    }

    @Tool("gets a summary of all registered software licenses in the system")
    public String getLicenseSummary() {
        log.info("AI Tool: Executing getLicenseSummary");
        try {
            Page<LicenseDto> licensePage = licenseService.getAllLicenses(null, PageRequest.of(0, 100));
            long totalLicenses = licensePage.getTotalElements();
            if (totalLicenses == 0) {
                return "There are no licenses registered in the system.";
            }

            return "Here is a summary of the first 10 licenses:\n" +
                    licensePage.getContent().stream()
                            .limit(10)
                            .map(lic -> String.format("- '%s' (Key: %s)",
                                    lic.getSoftwareName(),
                                    lic.getLicenseKey()))
                            .collect(Collectors.joining("\n"));

        } catch (Exception e) {
            log.error("AI Tool: Error fetching license summary", e);
            return "Sorry, I encountered an error while fetching the license summary.";
        }
    }

    @Tool("finds specific details for a given device ID, for example 'DEV-001'")
    public String getDeviceDetails(String deviceId) {
        log.info("AI Tool: Executing getDeviceDetails for deviceId: {}", deviceId);
        if (deviceId == null || deviceId.trim().isEmpty()) {
            return "You must provide a device ID to look up.";
        }
        try {
            DeviceDto device = deviceService.getDeviceById(deviceId);
            return String.format("Here are the details for device %s:\n- Type: %s\n- Status: %s\n- Location: %s\n- Model: %s",
                    device.getDeviceId(), device.getType(), device.getStatus(), device.getLocation(), device.getModel());
        } catch (Exception e) {
            log.error("AI Tool: Error fetching details for deviceId: {}", deviceId, e);
            return String.format("Sorry, I could not find any details for a device with the ID '%s'. Please check the ID and try again.", deviceId);
        }
    }
}