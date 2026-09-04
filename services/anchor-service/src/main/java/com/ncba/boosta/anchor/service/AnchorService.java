package com.ncba.boosta.anchor.service;

import com.ncba.boosta.anchor.dto.AnchorRequestDto;
import com.ncba.boosta.anchor.dto.AnchorResponseDto;

import java.util.List;
import java.util.UUID;
import java.math.BigDecimal;

public interface AnchorService {
    AnchorResponseDto create
            (AnchorRequestDto r);

    AnchorResponseDto get
            (UUID id);

    List<AnchorResponseDto> all();

        void consumeLimit(UUID anchorId, BigDecimal amount);

        void releaseLimit(UUID anchorId, BigDecimal amount);
}
