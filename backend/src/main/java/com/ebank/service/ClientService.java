package com.ebank.service;

import com.ebank.dto.ClientDTO;
import com.ebank.entity.Client;
import com.ebank.entity.Role;
import com.ebank.entity.User;
import com.ebank.repository.ClientRepository;
import com.ebank.repository.RoleRepository;
import com.ebank.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ClientService {

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Transactional
    public ClientDTO createClient(ClientDTO clientDTO) {
        // Vérifier l'unicité du numéro d'identité
        if (clientRepository.existsByNumeroIdentite(clientDTO.getNumeroIdentite())) {
            throw new RuntimeException("Ce numéro d'identité existe déjà");
        }

        // Vérifier l'unicité de l'email
        if (clientRepository.existsByEmail(clientDTO.getEmail())) {
            throw new RuntimeException("Cet email existe déjà");
        }

        // Créer l'utilisateur associé
        Role clientRole = roleRepository.findByName("CLIENT")
                .orElseThrow(() -> new RuntimeException("Rôle CLIENT non trouvé"));

        String username = clientDTO.getUsername() != null ? clientDTO.getUsername() : clientDTO.getEmail();
        String plainPassword = clientDTO.getPassword() != null ? clientDTO.getPassword() : "password123";

        User user = new User();
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(plainPassword));
        user.setEmail(clientDTO.getEmail());
        user.setRole(clientRole);
        user = userRepository.save(user);

        // Créer le client
        Client client = new Client();
        client.setNom(clientDTO.getNom());
        client.setPrenom(clientDTO.getPrenom());
        client.setNumeroIdentite(clientDTO.getNumeroIdentite());
        client.setEmail(clientDTO.getEmail());
        client.setAdresse(clientDTO.getAdresse());
        client.setUser(user);

        client = clientRepository.save(client);

        return convertToDTO(client);
    }

    public List<ClientDTO> getAllClients() {
        return clientRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public ClientDTO getClientById(Long id) {
        Client client = clientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Client non trouvé"));
        return convertToDTO(client);
    }

    public ClientDTO getClientByUserId(Long userId) {
        Client client = clientRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Client non trouvé pour cet utilisateur"));
        return convertToDTO(client);
    }

    private ClientDTO convertToDTO(Client client) {
        ClientDTO dto = new ClientDTO();
        dto.setId(client.getId());
        dto.setNom(client.getNom());
        dto.setPrenom(client.getPrenom());
        dto.setNumeroIdentite(client.getNumeroIdentite());
        dto.setEmail(client.getEmail());
        dto.setAdresse(client.getAdresse());
        return dto;
    }
}
