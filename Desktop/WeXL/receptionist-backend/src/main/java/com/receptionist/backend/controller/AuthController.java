package com.receptionist.backend.controller;

import com.receptionist.backend.dto.LoginRequest;
import com.receptionist.backend.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:4200")   // ✅ FIX 1: CORS for Angular
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody LoginRequest request) {

        String result = authService.login(request);

        return ResponseEntity.ok(result);
    }
}
