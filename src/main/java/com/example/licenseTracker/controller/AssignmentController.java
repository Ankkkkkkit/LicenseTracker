package com.example.licenseTracker.controller;

import com.example.licenseTracker.dto.AssignmentDto;
import com.example.licenseTracker.dto.AssignmentRequestDTO;
import com.example.licenseTracker.service.AssignmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assignments")
@PreAuthorize("hasAnyRole('ADMIN', 'NETWORK_ADMIN')")
public class AssignmentController {

    @Autowired
    private AssignmentService assignmentService;



    @GetMapping("/device/{deviceId}")
    public ResponseEntity<List<AssignmentDto>> getAssignmentsForDevice(@PathVariable String deviceId) {
        return ResponseEntity.ok(assignmentService.getAssignmentsByDeviceId(deviceId));
    }

    @PostMapping
    public ResponseEntity<AssignmentDto> createAssignment(@RequestBody AssignmentRequestDTO assignmentRequestDTO) {
        AssignmentDto createdAssignment = assignmentService.createAssignment(assignmentRequestDTO);
        return new ResponseEntity<>(createdAssignment, HttpStatus.CREATED);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAssignment(@PathVariable Integer id) {
        assignmentService.deleteAssignment(id);
        return ResponseEntity.noContent().build();
    }
}
