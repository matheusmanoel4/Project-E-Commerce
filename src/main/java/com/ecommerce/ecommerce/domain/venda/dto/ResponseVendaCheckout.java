package com.ecommerce.ecommerce.domain.venda.dto;

import java.util.List;

public record ResponseVendaCheckout(
    List<ResponseVenda> vendas,
    Double total
) {
}