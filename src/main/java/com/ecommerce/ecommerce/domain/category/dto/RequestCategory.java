package com.ecommerce.ecommerce.domain.category.dto;

import jakarta.validation.constraints.NotBlank;

public record RequestCategory(
    @NotBlank String description,
    Boolean active
) {}