package com.ncba.boosta.repayment.repository;

import com.ncba.boosta.repayment.entity.Repayment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface RepaymentRepository extends JpaRepository<Repayment, UUID> {
    List<Repayment> findByLoanId(UUID loanId);
}
