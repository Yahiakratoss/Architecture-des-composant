package com.ebank.controller;

import com.ebank.dto.ClientDTO;
import com.ebank.dto.CompteDTO;
import com.ebank.service.ClientService;
import com.ebank.service.CompteService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/agent")
@PreAuthorize("hasAuthority('ROLE_AGENT_GUICHET')")
@CrossOrigin(origins = "http://localhost:3000")
public class AgentController {

    @Autowired
    private ClientService clientService;

    @Autowired
    private CompteService compteService;

    @PostMapping("/clients")
    public ResponseEntity<ClientDTO> createClient(@Valid @RequestBody ClientDTO clientDTO) {
        ClientDTO created = clientService.createClient(clientDTO);
        return ResponseEntity.ok(created);
    }

    @GetMapping("/clients")
    public ResponseEntity<List<ClientDTO>> getAllClients() {
        return ResponseEntity.ok(clientService.getAllClients());
    }

    @GetMapping("/clients/{id}")
    public ResponseEntity<ClientDTO> getClientById(@PathVariable Long id) {
        return ResponseEntity.ok(clientService.getClientById(id));
    }

    @PostMapping("/comptes")
    public ResponseEntity<CompteDTO> createCompte(@Valid @RequestBody CompteDTO compteDTO) {
        CompteDTO created = compteService.createCompte(compteDTO);
        return ResponseEntity.ok(created);
    }

    @GetMapping("/comptes")
    public ResponseEntity<List<CompteDTO>> getAllComptes() {
        return ResponseEntity.ok(compteService.getAllComptes());
    }

    @GetMapping("/comptes/client/{clientId}")
    public ResponseEntity<List<CompteDTO>> getComptesByClient(@PathVariable Long clientId) {
        return ResponseEntity.ok(compteService.getComptesByClientId(clientId));
    }
}
