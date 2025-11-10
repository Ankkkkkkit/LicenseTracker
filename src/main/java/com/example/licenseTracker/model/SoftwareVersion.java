package com.example.licenseTracker.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Table(name = "software_versions")
@Getter
@Setter
public class SoftwareVersion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "sv_id")
    private Integer svId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "device_id", nullable = false)
    @JsonBackReference // Prevents infinite recursion in JSON serialization
    private Device device;

    @Column(name = "software_name", length = 100)
    private String softwareName;

    @Column(name = "current_version", length = 20)
    private String currentVersion;

    @Column(name = "latest_version", length = 20)
    private String latestVersion;

    @Enumerated(EnumType.STRING)
    @Column(name = "status")
    private SoftwareStatus status;

    @Column(name = "last_checked")
    private LocalDate lastChecked;
}
