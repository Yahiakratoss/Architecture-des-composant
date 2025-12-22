package com.ebank.controller;

import com.ebank.dto.ClientDTO;
import com.ebank.dto.CompteDTO;
import com.ebank.dto.OperationDTO;
import com.ebank.dto.VirementRequest;
import com.ebank.entity.User;
import com.ebank.repository.UserRepository;
import com.ebank.service.ClientService;
import com.ebank.service.CompteService;
import com.ebank.service.OperationService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/client")
@PreAuthorize("hasAuthority('ROLE_CLIENT')")
@CrossOrigin(origins = "http://localhost:3000")
public class ClientController {

    @Autowired
    private ClientService clientService;

    @Autowired
    private CompteService compteService;

    @Autowired
    private OperationService operationService;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/profile")
    public ResponseEntity<ClientDTO> getProfile(Authentication authentication) {
        User user = userRepository.findByUsername(authentication.getName())
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        return ResponseEntity.ok(clientService.getClientByUserId(user.getId()));
    }

    @GetMapping("/comptes")
    public ResponseEntity<List<CompteDTO>> getMyComptes(Authentication authentication) {
        User user = userRepository.findByUsername(authentication.getName())
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));
        ClientDTO client = clientService.getClientByUserId(user.getId());
        return ResponseEntity.ok(compteService.getComptesByClientId(client.getId()));
    }

    @GetMapping("/comptes/{compteId}/operations")
    public ResponseEntity<List<OperationDTO>> getLastOperations(@PathVariable Long compteId) {
        return ResponseEntity.ok(operationService.getLastOperations(compteId, 10));
    }

    @GetMapping("/comptes/{compteId}/operations/page")
    public ResponseEntity<Page<OperationDTO>> getOperationsPage(
            @PathVariable Long compteId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(operationService.getOperationsByCompte(compteId, page, size));
    }

    @PostMapping("/virement")
    public ResponseEntity<OperationDTO> effectuerVirement(@Valid @RequestBody VirementRequest request) {
        return ResponseEntity.ok(operationService.effectuerVirement(request));
    }
}
