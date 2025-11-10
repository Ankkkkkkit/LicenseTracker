package com.example.licenseTracker.service;

import com.example.licenseTracker.dto.VendorDto;
import com.example.licenseTracker.exceptions.VendorNotFoundException;
import com.example.licenseTracker.mapper.VendorMapper;
import com.example.licenseTracker.model.Vendor;
import com.example.licenseTracker.repository.VendorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class VendorServiceImpl implements VendorService {

    @Autowired
    private VendorRepository vendorRepository;

    @Autowired
    private VendorMapper vendorMapper;

    @Override
    public List<VendorDto> getAllVendors() {
        return vendorRepository.findAll().stream()
                .map(vendorMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public VendorDto getVendorById(Integer id) {
        return vendorRepository.findById(id)
                .map(vendorMapper::toDto)
                .orElseThrow(() -> new VendorNotFoundException("Vendor not found with id: " + id));
    }

    @Override
    public VendorDto saveVendor(VendorDto vendorDto) {
        Vendor vendor = vendorMapper.toEntity(vendorDto);
        return vendorMapper.toDto(vendorRepository.save(vendor));
    }

    @Override
    public VendorDto updateVendor(Integer id, VendorDto vendorDto) {
        Vendor existingVendor = vendorRepository.findById(id)
                .orElseThrow(() -> new VendorNotFoundException("Vendor not found with id: " + id));

        existingVendor.setVendorName(vendorDto.getVendorName());
        existingVendor.setSupportEmail(vendorDto.getSupportEmail());

        Vendor updatedVendor = vendorRepository.save(existingVendor);
        return vendorMapper.toDto(updatedVendor);
    }

    @Override
    public void deleteVendor(Integer id) {
        if (!vendorRepository.existsById(id)) {
            throw new VendorNotFoundException("Vendor not found with id: " + id);
        }
        vendorRepository.deleteById(id);
    }
}