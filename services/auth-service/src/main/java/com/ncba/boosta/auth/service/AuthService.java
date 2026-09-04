package com.ncba.boosta.auth.service;

import com.ncba.boosta.auth.dto.LoginRequest;
import com.ncba.boosta.auth.dto.LoginResponse;

public interface AuthService {
    LoginResponse login(LoginRequest request);
}
