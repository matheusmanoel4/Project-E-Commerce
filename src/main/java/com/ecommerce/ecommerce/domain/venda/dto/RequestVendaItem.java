package com.ecommerce.ecommerce.domain.venda.dto;

public record RequestVendaItem(
    Integer produto_id,
    Integer quantidade
) {
}