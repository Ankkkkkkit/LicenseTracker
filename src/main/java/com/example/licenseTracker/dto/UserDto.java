package com.example.licenseTracker.dto;

import com.example.licenseTracker.model.Role;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class UserDto {
    private Long id;
    private String email;
    private String role;

    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY) // Ensure password is only accepted, not sent back
    private String password;
}