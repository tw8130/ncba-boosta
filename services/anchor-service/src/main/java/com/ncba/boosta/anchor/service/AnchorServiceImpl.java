package com.ncba.boosta.anchor.service;

import com.ncba.boosta.anchor.dto.AnchorRequestDto;
import com.ncba.boosta.anchor.dto.AnchorResponseDto;
import com.ncba.boosta.anchor.entity.Anchor;
import com.ncba.boosta.anchor.repository.AnchorRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.math.BigDecimal;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor

public class AnchorServiceImpl implements AnchorService {
    final AnchorRepository repo;

    public AnchorResponseDto create(AnchorRequestDto d) {
        if (repo.existsByAnchorCode(d.getAnchorCode()))
            throw new IllegalArgumentException("Anchor code already exists");

        if (repo.existsByRegistrationNumber(d.getRegistrationNumber()))
            throw new IllegalArgumentException("Registration number already exists");

        if (repo.existsByCorporateEmail(d.getCorporateEmail()))
            throw new IllegalArgumentException("Corporate email already exists");

        Anchor a = new Anchor();
        a.setAnchorName(d.getAnchorName());
        a.setAnchorCode(d.getAnchorCode());
        a.setRegistrationNumber(d.getRegistrationNumber());
        a.setCorporateEmail(d.getCorporateEmail());
        a.setContactPersonName(d.getContactPersonName());
        a.setContactPhoneNumber(d.getContactPhoneNumber());
        a.setContactPersonEmail(d.getContactPersonEmail());
        a.setTotalPortfolioLimit(d.getTotalPortfolioLimit());
        a.setAvailablePortfolioLimit(d.getTotalPortfolioLimit());
        a.setFinancialYear(d.getFinancialYear());
        a.setScoringBatchReference(d.getScoringBatchReference());
        a.setAnchorStatus(d.getAnchorStatus());
        a.setIsActive(d.getIsActive());

        return map(repo.save(a));
    }

    public AnchorResponseDto get(UUID id) {
        return repo.findById(id).map(this::map).
                orElseThrow(() -> new EntityNotFoundException("Anchor not found"));
    }

    public List<AnchorResponseDto> all() {
        return repo.findAll().stream().map(this::map).toList();
    }

    @Transactional
    public void consumeLimit(UUID anchorId, BigDecimal amount) {
        if (repo.consumeAvailableLimit(anchorId, amount) == 0) {
            throw new IllegalStateException("Anchor does not have enough available portfolio limit");
        }
    }

    @Transactional
    public void releaseLimit(UUID anchorId, BigDecimal amount) {
        if (repo.releaseAvailableLimit(anchorId, amount) == 0) {
            throw new EntityNotFoundException("Anchor not found");
        }
    }

    AnchorResponseDto map(Anchor a) {
        return AnchorResponseDto.builder()
                .id(a.getId())
                .displayId(a.getAnchorNumber())
                .anchorName(a.getAnchorName())
                .anchorCode(a.getAnchorCode())
                .registrationNumber(a.getRegistrationNumber())
                .corporateEmail(a.getCorporateEmail())
                .contactPersonName(a.getContactPersonName())
                .contactPhoneNumber(a.getContactPhoneNumber())
                .contactPersonEmail(a.getContactPersonEmail())
                .financialYear(a.getFinancialYear())
                .scoringBatchReference(a.getScoringBatchReference())
                .totalPortfolioLimit(a.getTotalPortfolioLimit())
                .availablePortfolioLimit(a.getAvailablePortfolioLimit())
                .anchorStatus(a.getAnchorStatus().name())
                .isActive(a.getIsActive()).build();
    }
}
