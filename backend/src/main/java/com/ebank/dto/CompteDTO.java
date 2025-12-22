package com.ebank.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class CompteDTO {
    private Long id;
    
    @NotBlank(message = "Le RIB est obligatoire")
    private String rib;
    
    private BigDecimal solde;
    private String typeCompte;
    private String statut;
    
    @NotNull(message = "L'ID du client est obligatoire")
    private Long clientId;
    
    private String clientNom;
    private String clientPrenom;
}
