package com.ebank.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class VirementRequest {
    @NotBlank(message = "Le RIB source est obligatoire")
    private String ribSource;
    
    @NotBlank(message = "Le RIB destination est obligatoire")
    private String ribDestination;
    
    @NotNull(message = "Le montant est obligatoire")
    @DecimalMin(value = "0.01", message = "Le montant doit être supérieur à 0")
    private BigDecimal montant;
    
    private String description;
}
