package com.ncba.boosta.notification.service;

import com.ncba.boosta.notification.dto.NotificationRequest;
import com.ncba.boosta.notification.dto.NotificationResponse;
import com.ncba.boosta.notification.entity.Notification;
import com.ncba.boosta.notification.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class NotificationServiceImpl implements NotificationService {
    private final NotificationRepository repository;

    @Override
    public NotificationResponse create(NotificationRequest request) {
        Notification notification = Notification.builder().customerId(request.customerId()).channel(request.channel())
                .message(request.message()).build();
        return map(repository.save(notification));
    }

    @Override
    public List<NotificationResponse> getByCustomerId(UUID customerId) {
        return repository.findByCustomerId(customerId).stream().map(this::map).toList();
    }

    private NotificationResponse map(Notification value) {
        return new NotificationResponse(value.getId(), value.getCustomerId(), value.getChannel(), value.getMessage(),
                value.getStatus(), value.getCreatedAt());
    }
}
