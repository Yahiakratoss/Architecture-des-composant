package com.ebank.repository;

import com.ebank.entity.Operation;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OperationRepository extends JpaRepository<Operation, Long> {
    @Query("SELECT o FROM Operation o WHERE o.compteSource.id = :compteId OR o.compteDestination.id = :compteId ORDER BY o.dateOperation DESC")
    Page<Operation> findByCompteId(@Param("compteId") Long compteId, Pageable pageable);
    
    @Query("SELECT o FROM Operation o WHERE o.compteSource.id = :compteId OR o.compteDestination.id = :compteId ORDER BY o.dateOperation DESC")
    List<Operation> findTop10ByCompteId(@Param("compteId") Long compteId, Pageable pageable);
}
