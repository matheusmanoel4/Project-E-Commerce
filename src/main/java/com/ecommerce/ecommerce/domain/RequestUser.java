package com.ecommerce.ecommerce.domain;

import org.antlr.v4.runtime.misc.NotNull;

import java.time.LocalDateTime;

public record RequestUser(
        @NotNull String name,
        @NotNull String last_name,
        @NotNull String email,
        @NotNull String password,
        @NotNull String role) {
}
