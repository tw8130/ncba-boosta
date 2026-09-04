package com.ncba.boosta.scoring.client;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ncba.boosta.scoring.dto.CustomerLimitRequest;
import com.ncba.boosta.scoring.dto.ExternalScoreResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.math.BigDecimal;

@Component
public class ExternalScoringClient {
    private final RestClient restClient;
    private final ObjectMapper objectMapper;

    public ExternalScoringClient(RestClient.Builder builder, ObjectMapper objectMapper,
                                 @Value("${scoring.engine.url}") String scoringEngineUrl) {
        this.restClient = builder.baseUrl(scoringEngineUrl).build();
        this.objectMapper = objectMapper;
    }

    public ExternalScoreResponse score(CustomerLimitRequest request) {
        JsonNode response = restClient.post().uri("/score")
                .contentType(MediaType.APPLICATION_JSON)
                .body(request)
                .retrieve()
                .body(JsonNode.class);

        if (response == null || response.get("approvedLimit") == null) {
            throw new IllegalStateException("Scoring engine returned no approvedLimit");
        }

        BigDecimal approvedLimit = response.get("approvedLimit").decimalValue();
        BigDecimal availableLimit = response.has("availableLimit")
                ? response.get("availableLimit").decimalValue() : approvedLimit;
        String currency = response.hasNonNull("currency") ? response.get("currency").asText() : "KES";
        String status = response.hasNonNull("status") ? response.get("status").asText() : "APPROVED";
        return new ExternalScoreResponse(approvedLimit, availableLimit, currency, status);
    }
}