package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.UserDto;

import java.util.List;

public interface UserService {
    List<UserDto> getAllUsers();
    UserDto createUser(UserDto userDto);
    void deleteUser(Long id);
    UserDto getUserById(Long id);
    UserDto updateUser(Long id, UserDto userDto);
}