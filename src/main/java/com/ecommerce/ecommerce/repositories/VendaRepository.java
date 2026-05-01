package com.ecommerce.ecommerce.repositories;

import com.ecommerce.ecommerce.domain.venda.entity.Venda;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VendaRepository extends JpaRepository<Venda, Integer> {
}