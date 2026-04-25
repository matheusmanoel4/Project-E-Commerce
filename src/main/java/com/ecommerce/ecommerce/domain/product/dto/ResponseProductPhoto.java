package com.ecommerce.ecommerce.domain.product.dto;

import com.ecommerce.ecommerce.domain.product.entity.ProductPhoto;

public record ResponseProductPhoto(
    Integer id,
    String contentType,
    String url
) {
    public ResponseProductPhoto(ProductPhoto photo) {
        this(
            photo.getId(),
            photo.getImageContentType(),
            "/products/" + photo.getProduct().getId() + "/photos/" + photo.getId()
        );
    }
}
