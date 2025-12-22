package com.ebank.service;

import com.ebank.dto.OperationDTO;
import com.ebank.dto.VirementRequest;
import com.ebank.entity.Compte;
import com.ebank.entity.Operation;
import com.ebank.repository.CompteRepository;
import com.ebank.repository.OperationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OperationService {

    @Autowired
    private OperationRepository operationRepository;

    @Autowired
    private CompteRepository compteRepository;

    @Transactional
    public OperationDTO effectuerVirement(VirementRequest request) {
        // Récupérer le compte source
        Compte compteSource = compteRepository.findByRib(request.getRibSource())
                .orElseThrow(() -> new RuntimeException("Compte source non trouvé"));

        // Récupérer le compte destination
        Compte compteDestination = compteRepository.findByRib(request.getRibDestination())
                .orElseThrow(() -> new RuntimeException("Compte destination non trouvé"));

        // Vérifier que les comptes sont différents
        if (compteSource.getId().equals(compteDestination.getId())) {
            throw new RuntimeException("Le compte source et le compte destination doivent être différents");
        }

        // Vérifier que le compte source est actif
        if (compteSource.getStatut() != Compte.StatutCompte.ACTIF) {
            throw new RuntimeException("Le compte source n'est pas actif");
        }

        // Vérifier que le compte destination est actif
        if (compteDestination.getStatut() != Compte.StatutCompte.ACTIF) {
            throw new RuntimeException("Le compte destination n'est pas actif");
        }

        // Vérifier le solde suffisant
        if (compteSource.getSolde().compareTo(request.getMontant()) < 0) {
            throw new RuntimeException("Solde insuffisant pour effectuer ce virement");
        }

        // Effectuer le virement
        compteSource.setSolde(compteSource.getSolde().subtract(request.getMontant()));
        compteDestination.setSolde(compteDestination.getSolde().add(request.getMontant()));

        compteRepository.save(compteSource);
        compteRepository.save(compteDestination);

        // Créer l'opération
        Operation operation = new Operation();
        operation.setTypeOperation(Operation.TypeOperation.VIREMENT);
        operation.setMontant(request.getMontant());
        operation.setDescription(request.getDescription());
        operation.setCompteSource(compteSource);
        operation.setCompteDestination(compteDestination);

        operation = operationRepository.save(operation);

        return convertToDTO(operation);
    }

    public List<OperationDTO> getLastOperations(Long compteId, int limit) {
        Pageable pageable = PageRequest.of(0, limit);
        return operationRepository.findTop10ByCompteId(compteId, pageable).stream()
                .map(op -> convertToDTOWithContext(op, compteId))
                .collect(Collectors.toList());
    }

    public Page<OperationDTO> getOperationsByCompte(Long compteId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return operationRepository.findByCompteId(compteId, pageable)
                .map(op -> convertToDTOWithContext(op, compteId));
    }

    private OperationDTO convertToDTO(Operation operation) {
        OperationDTO dto = new OperationDTO();
        dto.setId(operation.getId());
        dto.setTypeOperation(operation.getTypeOperation().name());
        dto.setMontant(operation.getMontant());
        dto.setDateOperation(operation.getDateOperation());
        dto.setDescription(operation.getDescription());
        dto.setCompteSourceRib(operation.getCompteSource().getRib());
        if (operation.getCompteDestination() != null) {
            dto.setCompteDestinationRib(operation.getCompteDestination().getRib());
        }
        return dto;
    }

    private OperationDTO convertToDTOWithContext(Operation operation, Long compteId) {
        OperationDTO dto = new OperationDTO();
        dto.setId(operation.getId());
        dto.setTypeOperation(operation.getTypeOperation().name());
        dto.setDescription(operation.getDescription());
        dto.setCompteSourceRib(operation.getCompteSource().getRib());

        // Déterminer le signe du montant selon le contexte
        BigDecimal montant = operation.getMontant();

        if (operation.getCompteDestination() != null) {
            // C'est un VIREMENT
            dto.setCompteDestinationRib(operation.getCompteDestination().getRib());
            // Si le compte est la SOURCE = débit (négatif)
            // Si le compte est la DESTINATION = crédit (positif)
            if (operation.getCompteSource().getId().equals(compteId)) {
                montant = montant.negate(); // Virement envoyé = négatif
            }
            // Sinon c'est la destination, montant reste positif
        } else {
            // C'est DEPOT ou RETRAIT
            if (operation.getTypeOperation() == Operation.TypeOperation.RETRAIT) {
                montant = montant.negate(); // Retrait = négatif
            }
            // Depot reste positif
        }

        dto.setMontant(montant);
        dto.setDateOperation(operation.getDateOperation());
        return dto;
    }
}
