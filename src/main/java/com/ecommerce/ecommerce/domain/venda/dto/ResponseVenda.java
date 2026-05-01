package com.ecommerce.ecommerce.domain.venda.dto;

import com.ecommerce.ecommerce.domain.venda.entity.Venda;

import java.time.LocalDateTime;

public record ResponseVenda(
    Integer id,
    Integer usuario_id,
    Integer produto_id,
    Double valor,
    LocalDateTime dt_efetuado
) {
    public ResponseVenda(Venda venda) {
        this(
            venda.getId(),
            venda.getUsuario().getId(),
            venda.getProduto().getId(),
            venda.getValor(),
            venda.getDtEfetuado()
        );
    }
}