package com.ncba.boosta.disbursement.repository;

import com.ncba.boosta.disbursement.entity.Disbursement;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface DisbursementRepository extends JpaRepository<Disbursement, UUID> {
    List<Disbursement> findByLoanId(UUID loanId);
}
