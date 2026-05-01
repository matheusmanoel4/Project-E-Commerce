package com.ecommerce.ecommerce.domain.venda.dto;

import java.util.List;

public record RequestVendaCheckout(
    Integer usuario_id,
    List<RequestVendaItem> itens
) {
}