package com.ncba.boosta.disbursement.client;

import com.ncba.boosta.disbursement.dto.DisbursementRequest;
import com.ncba.boosta.disbursement.dto.T24DisbursementResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class T24Client {
    private final RestClient restClient;

    public T24Client(RestClient.Builder builder, @Value("${t24.url}") String t24Url) {
        this.restClient = builder.baseUrl(t24Url).build();
    }

    public T24DisbursementResponse disburse(DisbursementRequest request) {
        return restClient.post().uri("/disbursements")
                .contentType(MediaType.APPLICATION_JSON).body(request).retrieve()
                .body(T24DisbursementResponse.class);
    }
}