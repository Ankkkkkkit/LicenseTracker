package com.example.licenseTracker.repository;

import com.example.licenseTracker.model.SoftwareVersion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SoftwareVersionRepository extends JpaRepository<SoftwareVersion, Integer> {
    List<SoftwareVersion> findByDeviceDeviceId(String deviceId);
}
