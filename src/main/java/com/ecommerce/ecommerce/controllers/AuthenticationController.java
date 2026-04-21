package com.ecommerce.ecommerce.controllers;

import com.ecommerce.ecommerce.domain.user.dto.AuthenticationDTO;
import com.ecommerce.ecommerce.domain.user.dto.LoginResponseDTO;
import com.ecommerce.ecommerce.domain.user.entity.User;
import com.ecommerce.ecommerce.security.Security.TokenService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;


@RestController
@RequestMapping
public class AuthenticationController {
    @Autowired
    private TokenService tokenService;
    @Autowired
    AuthenticationManager authenticationManager;


    @PostMapping("/auth/login")
    public ResponseEntity login(@RequestBody @Valid AuthenticationDTO data) {
        var usernamePassword = new UsernamePasswordAuthenticationToken(data.email(), data.password());
        var auth = this.authenticationManager.authenticate(usernamePassword);
        var token = tokenService.generateToken((User) auth.getPrincipal());
        return ResponseEntity.ok(new LoginResponseDTO(token));
    }
}
