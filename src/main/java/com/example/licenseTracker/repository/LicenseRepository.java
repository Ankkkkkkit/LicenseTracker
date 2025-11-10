package com.example.licenseTracker.repository;

import com.example.licenseTracker.model.License;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.time.LocalDate;

@Repository
public interface LicenseRepository extends JpaRepository<License, String> {

    /**
     * Finds licenses that are expiring on or before a given date.
     * @param expiryDate The cutoff date for expiration.
     * @param pageable The pagination information.
     * @return A page of expiring licenses.
     */
    @Query("SELECT l FROM License l WHERE l.validTo <= :expiryDate")
    Page<License> findExpiringSoon(@Param("expiryDate") LocalDate expiryDate, Pageable pageable);

    List<License> findByValidToBetween(LocalDate startDate, LocalDate endDate);
}
