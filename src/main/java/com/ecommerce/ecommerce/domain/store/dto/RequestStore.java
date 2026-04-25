package com.ecommerce.ecommerce.domain.store.dto;

public record RequestStore(
    String name,
    String description,
    String email,
    String phone,
    String document, // CNPJ ou CPF
    String documentType
) {}

    

