package com.example.licenseTracker.repository;

import com.example.licenseTracker.model.Assignment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AssignmentRepository extends JpaRepository<Assignment, Integer>, JpaSpecificationExecutor<Assignment> {

    Long countByLicenseLicenseKey(String licenseKey);

    List<Assignment> findByLicenseLicenseKey(String licenseKey);

    List<Assignment> findByDeviceDeviceId(String deviceId);
}
