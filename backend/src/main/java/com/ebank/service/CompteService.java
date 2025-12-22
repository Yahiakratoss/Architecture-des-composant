package com.ebank.service;

import com.ebank.dto.CompteDTO;
import com.ebank.entity.Client;
import com.ebank.entity.Compte;
import com.ebank.repository.ClientRepository;
import com.ebank.repository.CompteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CompteService {
    
    @Autowired
    private CompteRepository compteRepository;
    
    @Autowired
    private ClientRepository clientRepository;
    
    @Transactional
    public CompteDTO createCompte(CompteDTO compteDTO) {
        // Valider le RIB (format marocain: 24 chiffres)
        if (!isValidRib(compteDTO.getRib())) {
            throw new RuntimeException("RIB invalide. Le format doit être de 24 chiffres");
        }
        
        // Vérifier l'unicité du RIB
        if (compteRepository.existsByRib(compteDTO.getRib())) {
            throw new RuntimeException("Ce RIB existe déjà");
        }
        
        // Récupérer le client
        Client client = clientRepository.findById(compteDTO.getClientId())
                .orElseThrow(() -> new RuntimeException("Client non trouvé"));
        
        Compte compte = new Compte();
        compte.setRib(compteDTO.getRib());
        compte.setSolde(compteDTO.getSolde() != null ? compteDTO.getSolde() : BigDecimal.ZERO);
        compte.setTypeCompte(compteDTO.getTypeCompte() != null ? 
                Compte.TypeCompte.valueOf(compteDTO.getTypeCompte()) : Compte.TypeCompte.COURANT);
        compte.setStatut(Compte.StatutCompte.ACTIF);
        compte.setClient(client);
        
        compte = compteRepository.save(compte);
        
        return convertToDTO(compte);
    }
    
    public List<CompteDTO> getComptesByClientId(Long clientId) {
        return compteRepository.findByClientId(clientId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public CompteDTO getCompteByRib(String rib) {
        Compte compte = compteRepository.findByRib(rib)
                .orElseThrow(() -> new RuntimeException("Compte non trouvé"));
        return convertToDTO(compte);
    }
    
    public List<CompteDTO> getAllComptes() {
        return compteRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    private boolean isValidRib(String rib) {
        // Format RIB marocain: 24 chiffres
        return rib != null && rib.matches("\\d{24}");
    }
    
    private CompteDTO convertToDTO(Compte compte) {
        CompteDTO dto = new CompteDTO();
        dto.setId(compte.getId());
        dto.setRib(compte.getRib());
        dto.setSolde(compte.getSolde());
        dto.setTypeCompte(compte.getTypeCompte().name());
        dto.setStatut(compte.getStatut().name());
        dto.setClientId(compte.getClient().getId());
        dto.setClientNom(compte.getClient().getNom());
        dto.setClientPrenom(compte.getClient().getPrenom());
        return dto;
    }
}
