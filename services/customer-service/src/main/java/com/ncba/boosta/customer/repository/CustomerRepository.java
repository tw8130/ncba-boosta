package com.ncba.boosta.customer.repository;

import com.ncba.boosta.customer.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface CustomerRepository extends JpaRepository<Customer, UUID> {
    Optional<Customer> findByEcosystemId(String id);

    Optional<Customer> findByBusinessEmail(String email);

    boolean existsByBusinessEmail(String v);

    boolean existsByBusinessRegistrationNumber(String v);

    boolean existsByAccountNumber(String v);
}
