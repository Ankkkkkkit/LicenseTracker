package com.example.licenseTracker.model;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "devices")
@Getter
@Setter
public class Device {

    @Id
    @Column(name = "device_id", length = 30)
    private String deviceId;

    @Column(length = 30)
    private String type;

    @Column(name = "ip_address", length = 15, unique = true)
    private String ipAddress;

    @Column(length = 100)
    private String location;

    @Column(length = 50)
    private String model;

    @Enumerated(EnumType.STRING)
    @Column(name = "status")
    private Status status;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;


    @OneToMany(mappedBy = "device", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference // Manages the forward part of the reference
    private List<SoftwareVersion> softwareVersions;

    @OneToMany(mappedBy = "device", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference("device-assignment") // Add this annotation
    private List<Assignment> assignments;
}
