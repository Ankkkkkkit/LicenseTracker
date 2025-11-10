package com.example.licenseTracker.dto;

import com.example.licenseTracker.model.Status;
import com.opencsv.bean.CsvBindByName;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class DeviceDto {

    @CsvBindByName(column = "deviceId")
    private String deviceId;
    @CsvBindByName(column = "type")
    private String type;
    @CsvBindByName(column = "ipAddress")
    private String ipAddress;
    @CsvBindByName(column = "location")
    private String location;
    @CsvBindByName(column = "model")
    private String model;
    @CsvBindByName(column = "status")
    private Status status;

    private LocalDateTime createdAt;
}
