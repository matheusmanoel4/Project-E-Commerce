package com.ecommerce.ecommerce.domain.user;

import jakarta.validation.constraints.NotNull;

public record RequestUser(
    @NotNull String name,
    @NotNull String last_name,
    @NotNull String email,
    @NotNull String password,
    @NotNull UserRole role
) {}
