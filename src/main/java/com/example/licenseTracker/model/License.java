package com.example.licenseTracker.model;

import jakarta.persistence.*;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "licenses")
@Getter
@Setter
public class License {

    @Id
    @Column(name = "license_key", length = 50)
    private String licenseKey;

    @Column(name = "software_name", length = 100)
    private String softwareName;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "vendor_id")
    private Vendor vendor;

    @Column(name = "valid_from")
    private LocalDate validFrom;

    @Column(name = "valid_to")
    private LocalDate validTo;

    @Enumerated(EnumType.STRING)
    @Column(name = "license_type")
    private LicenseType licenseType;

    @Column(name = "max_usage")
    private Integer maxUsage;

    @Column(name = "cost")
    private Long cost;

    @Lob
    private String notes;

    @OneToMany(mappedBy = "license", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference("license-assignment")
    private List<Assignment> assignments;
}
