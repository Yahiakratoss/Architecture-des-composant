package com.ebank.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class OperationDTO {
    private Long id;
    private String typeOperation;
    private BigDecimal montant;
    private LocalDateTime dateOperation;
    private String description;
    private String compteSourceRib;
    private String compteDestinationRib;
}
