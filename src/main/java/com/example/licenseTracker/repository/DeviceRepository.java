package com.example.licenseTracker.repository;

import com.example.licenseTracker.model.Device;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DeviceRepository extends JpaRepository<Device, String> {

    /**
     * Finds devices by performing a case-insensitive search across the deviceId, ipAddress, and location fields.
     * This is used for the search functionality on the Device Dashboard.
     *
     * @param search   The search term provided by the user.
     * @param pageable The pagination information.
     * @return A paginated list of matching devices.
     */
    @Query("SELECT d FROM Device d WHERE " +
            "LOWER(d.deviceId) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
            "LOWER(d.ipAddress) LIKE LOWER(CONCAT('%', :search, '%')) OR " +
            "LOWER(d.location) LIKE LOWER(CONCAT('%', :search, '%'))")
    Page<Device> searchAllFields(@Param("search") String search, Pageable pageable);

    /**
     * Counts devices whose status is not in the provided list.
     * This is used for the "Devices at Risk" statistic on the main dashboard.
     *
     * @param statuses A list of statuses to exclude from the count (e.g., "ACTIVE").
     * @return The count of devices not matching the given statuses.
     */
    long countByStatusNotIn(List<String> statuses);
}