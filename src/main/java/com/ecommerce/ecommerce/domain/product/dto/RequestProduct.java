package com.ecommerce.ecommerce.domain.product.dto;

public record RequestProduct(
    String name,
    String description,
    Double price,
    int category_id,
    int stock
) {}
