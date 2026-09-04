package com.ncba.boosta.notification.controller;

import com.ncba.boosta.notification.dto.NotificationRequest;
import com.ncba.boosta.notification.dto.NotificationResponse;
import com.ncba.boosta.notification.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {
    private final NotificationService service;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public NotificationResponse create(@RequestBody NotificationRequest request) {
        return service.create(request);
    }

    @GetMapping("/customer/{customerId}")
    public List<NotificationResponse> getByCustomer(@PathVariable UUID customerId) {
        return service.getByCustomerId(customerId);
    }
}
