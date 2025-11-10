package com.example.licenseTracker.mapper;

import com.example.licenseTracker.dto.LicenseDto;
import com.example.licenseTracker.model.License;
import com.example.licenseTracker.repository.AssignmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component
public class LicenseMapper {

    // We need the repository to calculate usage count for the dashboard
    @Autowired
    private AssignmentRepository assignmentRepository;




    /**
     * Converts a License entity to a LicenseDto.
     * This method now also populates the vendor's name and calculates the current usage count.
     *
     * @param license The License entity to convert.
     * @return The corresponding LicenseDto.
     */
    public LicenseDto toDto(License license) {
        LicenseDto dto=new LicenseDto();
        dto.setLicenseKey(license.getLicenseKey());
        dto.setSoftwareName(license.getSoftwareName());
        dto.setValidFrom(license.getValidFrom());
        dto.setValidTo(license.getValidTo());
        dto.setLicenseType(license.getLicenseType());
        dto.setMaxUsage(license.getMaxUsage());
        dto.setNotes(license.getNotes());
        dto.setCost(license.getCost());


        // Populate vendor information if it exists
        if (license.getVendor() != null) {
            dto.setVendorId(license.getVendor().getVendorId());
            dto.setVendorName(license.getVendor().getVendorName());
        }

        // Calculate and set the current usage count by querying the assignments
        dto.setUsageCount(assignmentRepository.countByLicenseLicenseKey(license.getLicenseKey()));

        return dto;
    }

    /**
     * Converts a LicenseDto to a License entity.
     * Note that the Vendor entity is not set here; it's handled in the service layer
     * to ensure the vendor exists before associating it.
     *
     * @param dto The LicenseDto to convert.
     * @return The corresponding License entity.
     */
    public License toEntity(LicenseDto dto) {

        License license=new License();
        license.setLicenseKey(dto.getLicenseKey());
        license.setSoftwareName(dto.getSoftwareName());
        // The vendor relationship is set in the service layer after fetching it from the DB
        license.setValidFrom(dto.getValidFrom());
        license.setValidTo(dto.getValidTo());
        license.setLicenseType(dto.getLicenseType());
        license.setMaxUsage(dto.getMaxUsage());
        license.setNotes(dto.getNotes());
        license.setCost(dto.getCost());


        return license;
    }
}