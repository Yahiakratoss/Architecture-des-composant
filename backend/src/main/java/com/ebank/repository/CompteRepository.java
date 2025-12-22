package com.ebank.repository;

import com.ebank.entity.Compte;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CompteRepository extends JpaRepository<Compte, Long> {
    Optional<Compte> findByRib(String rib);
    List<Compte> findByClientId(Long clientId);
    boolean existsByRib(String rib);
}
