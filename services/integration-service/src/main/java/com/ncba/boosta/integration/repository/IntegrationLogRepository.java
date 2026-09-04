package com.ncba.boosta.integration.repository;

import com.ncba.boosta.integration.entity.IntegrationLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface IntegrationLogRepository extends JpaRepository<IntegrationLog, UUID> {
}
