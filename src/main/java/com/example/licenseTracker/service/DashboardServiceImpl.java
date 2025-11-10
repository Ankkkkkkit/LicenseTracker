package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.DashboardStatsDto;
import com.example.licenseTracker.model.Status;
import com.example.licenseTracker.repository.DeviceRepository;
import com.example.licenseTracker.repository.LicenseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Arrays;

@Service
public class DashboardServiceImpl implements DashboardService {

    @Autowired
    private DeviceRepository deviceRepository;
    @Autowired
    private LicenseRepository licenseRepository;



    @Override
    public DashboardStatsDto getDashboardStats() {
        DashboardStatsDto stats = new DashboardStatsDto();

        stats.setTotalDevices(deviceRepository.count());
        stats.setTotalLicenses(licenseRepository.count());

        // Devices at risk are those not 'ACTIVE'
        long devicesAtRisk = deviceRepository.countByStatusNotIn(Arrays.asList(Status.ACTIVE.name()));
        stats.setDevicesAtRisk(devicesAtRisk);

        // Licenses expiring in the next 90 days
        LocalDate ninetyDaysFromNow = LocalDate.now().plusDays(90);
        long expiringCount = licenseRepository.findExpiringSoon(ninetyDaysFromNow, Pageable.unpaged()).getTotalElements();
        stats.setLicensesExpiringSoon(expiringCount);

        return stats;
    }
}