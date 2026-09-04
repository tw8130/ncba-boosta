package com.ncba.boosta.loan.repository;

import com.ncba.boosta.loan.entity.Loan;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface LoanRepository extends JpaRepository<Loan, UUID> {
    List<Loan> findByCustomerId(UUID id);

    List<Loan> findByAnchorId(UUID id);

    long countByCustomerId(UUID id);
}
