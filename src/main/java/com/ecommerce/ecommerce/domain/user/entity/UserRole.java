package com.ecommerce.ecommerce.domain.user.entity;

import lombok.Getter;

@Getter
public enum UserRole {
    admin("admin"),
    user("user"),
    custumer("customer"),
    seller("seller");

    private String role;

    UserRole(String role){
        this.role = role;
    }
}
