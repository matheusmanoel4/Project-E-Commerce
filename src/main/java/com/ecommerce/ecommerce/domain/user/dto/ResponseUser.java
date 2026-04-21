package com.ecommerce.ecommerce.domain.user.dto;

import com.ecommerce.ecommerce.domain.user.entity.User;
import com.ecommerce.ecommerce.domain.user.entity.UserRole;

public record ResponseUser(
    Integer id,
    String name,
    String last_name,
    String email,
    UserRole role
) {
    public ResponseUser(User user) {
        this(user.getId(), user.getName(), user.getLast_name(), user.getEmail(), user.getRole());
    }
}
