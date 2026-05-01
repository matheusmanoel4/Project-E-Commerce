package com.ecommerce.ecommerce.domain.category.dto;

import com.ecommerce.ecommerce.domain.category.entity.Category;

import java.time.LocalDateTime;

public record ResponseCategory(
    Integer id,
    String description,
    Boolean active,
    LocalDateTime createdAt,
    LocalDateTime updatedAt
) {
    public ResponseCategory(Category category) {
        this(
            category.getId(),
            category.getDescription(),
            category.getActive(),
            category.getCreatedAt(),
            category.getUpdatedAt()
        );
    }
}