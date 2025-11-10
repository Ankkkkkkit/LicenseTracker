package com.example.licenseTracker.controller;

import com.example.licenseTracker.exceptions.UserCredentialsWrongException;
import com.example.licenseTracker.model.User;
import com.example.licenseTracker.repository.UserRepository;
import com.example.licenseTracker.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;
    @Autowired
    private JwtUtil jwtUtil;
    @Autowired
    private UserRepository userRepository;

    // Using constructor injection for robust dependency management


    @PostMapping
    public ResponseEntity<?> createAuthenticationToken(@RequestBody AuthRequest authenticationRequest) throws Exception {
        try {
            // Authenticate the user with the AuthenticationManager
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(authenticationRequest.getEmail(), authenticationRequest.getPassword())
            );
        } catch (BadCredentialsException e) {
            throw new UserCredentialsWrongException("Incorrect username or password");
        }

        // If authentication is successful, generate a token
        final User user = userRepository.findByEmail(authenticationRequest.getEmail())
                .orElseThrow(() -> new Exception("User not found after successful authentication"));
        
        final String jwt = jwtUtil.generateToken(user);

        return ResponseEntity.ok(jwt);
    }
}
