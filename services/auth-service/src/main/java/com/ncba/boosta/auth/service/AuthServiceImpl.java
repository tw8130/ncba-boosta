package com.ncba.boosta.auth.service;

import com.ncba.boosta.auth.dto.LoginRequest;
import com.ncba.boosta.auth.dto.LoginResponse;
import com.ncba.boosta.auth.entity.User;
import com.ncba.boosta.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Comparator;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;

    @Override
    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new IllegalArgumentException("Invalid username or password"));

        if (!"password".equals(request.getPassword())) {
            throw new IllegalArgumentException("Invalid username or password");
        }

        String role = user.getRoles() == null || user.getRoles().isEmpty()
                ? "USER"
                : user.getRoles().stream()
                .min(Comparator.comparing(roleEntity -> roleEntity.getName()))
                .map(roleEntity -> roleEntity.getName())
                .orElse("USER");

        return LoginResponse.builder()
                .token("demo-token-for-" + user.getUsername())
                .username(user.getUsername())
                .role(role)
                .build();
    }
}
