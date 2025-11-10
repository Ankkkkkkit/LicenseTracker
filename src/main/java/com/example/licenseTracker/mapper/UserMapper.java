package com.example.licenseTracker.mapper;

import com.example.licenseTracker.dto.UserDto;
import com.example.licenseTracker.model.Role;
import com.example.licenseTracker.model.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {

    /**
     * Converts a User entity to a UserDto.
     * The password is intentionally not mapped to prevent it from being exposed.
     * The "ROLE_" prefix is removed from the role name for cleaner frontend display.
     *
     * @param user The User entity to convert.
     * @return A populated UserDto.
     */
    public UserDto toDto(User user) {
        if (user == null) {
            return null;
        }
        UserDto dto = new UserDto();
        dto.setId(user.getId());
        // Assuming the User entity's email field is used as the username
        dto.setEmail(user.getEmail());

        if (user.getRole() != null) {
            // Remove "ROLE_" prefix to send a clean name to the frontend
            dto.setRole(user.getRole().name().replace("ROLE_", ""));
        }
        return dto;
    }

    /**
     * Converts a UserDto to a User entity.
     * The password is not set here; it should be handled by the service layer for encoding.
     *
     * @param dto The UserDto to convert.
     * @return A populated User entity.
     */
    public User toEntity(UserDto dto) {
        if (dto == null) {
            return null;
        }
        User user = new User();
        user.setEmail(dto.getEmail());

        // Safely convert the incoming string role to the Role enum
        // by adding the "ROLE_" prefix. This fixes the deserialization error.
        if (dto.getRole() != null && !dto.getRole().isEmpty()) {
            try {
                user.setRole(Role.valueOf("ROLE_" + dto.getRole().toUpperCase()));
            } catch (IllegalArgumentException e) {
                // Handle cases where an invalid role string is sent from the frontend
                throw new IllegalArgumentException("Invalid role provided: " + dto.getRole());
            }
        }
        return user;
    }
}