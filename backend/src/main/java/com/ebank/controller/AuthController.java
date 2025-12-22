package com.ebank.controller;

import com.ebank.dto.AuthRequest;
import com.ebank.dto.AuthResponse;
import com.ebank.dto.ChangePasswordRequest;
import com.ebank.entity.User;
import com.ebank.repository.UserRepository;
import com.ebank.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody AuthRequest request) {
        AuthResponse response = authService.authenticate(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/change-password")
    public ResponseEntity<?> changePassword(Authentication authentication,
                                            @Valid @RequestBody ChangePasswordRequest request) {
        authService.changePassword(authentication.getName(), request);
        return ResponseEntity.ok().body("Mot de passe modifié avec succès");
    }

    @GetMapping("/debug/{username}")
    public ResponseEntity<Map<String, Object>> debug(@PathVariable String username,
                                                     @RequestParam String password) {
        Map<String, Object> result = new HashMap<>();

        // Générer le hash BCrypt pour le mot de passe fourni
        String newHash = passwordEncoder.encode(password);
        result.put("newBcryptHash", newHash);

        // Vérifier si l'utilisateur existe
        Optional<User> userOpt = userRepository.findByUsername(username);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            result.put("userFound", true);
            result.put("storedHash", user.getPassword());
            result.put("passwordMatches", passwordEncoder.matches(password, user.getPassword()));
            result.put("role", user.getRole().getName());
        } else {
            result.put("userFound", false);
        }

        return ResponseEntity.ok(result);
    }

    @PostMapping("/reset-password/{username}")
    public ResponseEntity<Map<String, String>> resetPassword(@PathVariable String username,
                                                             @RequestParam String newPassword) {
        Map<String, String> result = new HashMap<>();

        Optional<User> userOpt = userRepository.findByUsername(username);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            user.setPassword(passwordEncoder.encode(newPassword));
            userRepository.save(user);
            result.put("status", "success");
            result.put("message", "Mot de passe réinitialisé pour " + username);
        } else {
            result.put("status", "error");
            result.put("message", "Utilisateur non trouvé");
        }

        return ResponseEntity.ok(result);
    }
}
