package com.ecommerce.ecommerce.domain.store.dto;
import com.ecommerce.ecommerce.domain.store.entity.Store;

public record ResponseStore(
    Integer id,
    String name,
    String description,
    String email,
    String phone,
    String document, // CNPJ ou CPF
    String documentType
) {
    public ResponseStore(Store store) {
        this(store.getId(), store.getName(), store.getDescription(), store.getEmail(), store.getPhone(), store.getDocument(), store.getDocumentType());
    }
}