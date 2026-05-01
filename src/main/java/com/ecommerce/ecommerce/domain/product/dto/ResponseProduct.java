package com.ecommerce.ecommerce.domain.product.dto;
import com.ecommerce.ecommerce.domain.product.entity.Product;

public record ResponseProduct(
    Integer id,
    String name,
    String description,
    Double price,
    int category_id,
    int stock,
    String photo_url
) {
    public ResponseProduct(Product product) {
        this(
            product.getId(),
            product.getName(),
            product.getDescription(),
            product.getPrice(),
            product.getCategory_id(),
            product.getStock(),
            "/products/" + product.getId() + "/photo"
        );
    }
}