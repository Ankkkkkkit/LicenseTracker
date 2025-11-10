package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.ReportDto;
import com.example.licenseTracker.model.Assignment;
import com.example.licenseTracker.model.Device;
import com.example.licenseTracker.model.License;
import com.example.licenseTracker.model.Vendor;
import com.example.licenseTracker.repository.AssignmentRepository;
import jakarta.persistence.criteria.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ReportServiceImpl implements ReportService {

    @Autowired
    private AssignmentRepository assignmentRepository;




    @Override
    public List<ReportDto> generateReport(Integer vendorId, String softwareName, String location) {
        Specification<Assignment> spec = (root, query, cb) -> {
            Join<Assignment, License> licenseJoin = root.join("license", JoinType.LEFT);
            Join<Assignment, Device> deviceJoin = root.join("device", JoinType.LEFT);
            Join<License, Vendor> vendorJoin = licenseJoin.join("vendor", JoinType.LEFT);

            List<Predicate> predicates = new ArrayList<>();

            if (vendorId != null) {
                predicates.add(cb.equal(vendorJoin.get("vendorId"), vendorId));
            }
            if (softwareName != null && !softwareName.isEmpty()) {
                predicates.add(cb.equal(licenseJoin.get("softwareName"), softwareName));
            }
            if (location != null && !location.isEmpty()) {
                predicates.add(cb.equal(deviceJoin.get("location"), location));
            }

            query.distinct(true);
            return cb.and(predicates.toArray(new Predicate[0]));
        };

        List<Assignment> assignments = assignmentRepository.findAll(spec);
//        System.out.println("Assignments fetched: " + assignments.size());

        return assignments.stream().map(this::mapToReportDto).collect(Collectors.toList());
    }


    private ReportDto mapToReportDto(Assignment assignment) {
        ReportDto dto = new ReportDto();
        System.out.println("Mapping assignment ID: " + assignment.getAssignmentId());
        // Null-safe mapping for License properties
        if (assignment.getLicense() != null) {
            dto.setLicenseKey(assignment.getLicense().getLicenseKey());
            dto.setSoftwareName(assignment.getLicense().getSoftwareName());
            dto.setExpiryDate(assignment.getLicense().getValidTo());
            if (assignment.getLicense().getVendor() != null) {
                dto.setVendorName(assignment.getLicense().getVendor().getVendorName());
            }
        }

        // Null-safe mapping for Device properties
        if (assignment.getDevice() != null) {
            dto.setDeviceId(assignment.getDevice().getDeviceId());
            dto.setDeviceLocation(assignment.getDevice().getLocation());
        }

        return dto;
    }
}