package com.ncba.boosta.integration.dto;

public record IntegrationRequest(String provider, String operation, String payload) {
}
