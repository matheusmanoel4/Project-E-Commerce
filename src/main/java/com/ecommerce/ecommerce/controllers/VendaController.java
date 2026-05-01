package com.ecommerce.ecommerce.controllers;

import com.ecommerce.ecommerce.domain.venda.dto.RequestVendaCheckout;
import com.ecommerce.ecommerce.domain.venda.dto.RequestVendaItem;
import com.ecommerce.ecommerce.domain.venda.dto.ResponseVenda;
import com.ecommerce.ecommerce.domain.venda.dto.ResponseVendaCheckout;
import com.ecommerce.ecommerce.domain.venda.entity.Venda;
import com.ecommerce.ecommerce.domain.product.entity.Product;
import com.ecommerce.ecommerce.domain.user.entity.User;
import com.ecommerce.ecommerce.repositories.ProductRepository;
import com.ecommerce.ecommerce.repositories.UserRepository;
import com.ecommerce.ecommerce.repositories.VendaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;

import static org.springframework.http.HttpStatus.BAD_REQUEST;
import static org.springframework.http.HttpStatus.NOT_FOUND;

@RestController
@RequestMapping("/sales")
public class VendaController {

    @Autowired
    private VendaRepository vendaRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    @GetMapping
    public ResponseEntity getAllSales() {
        var sales = vendaRepository.findAll().stream().map(ResponseVenda::new).toList();
        return ResponseEntity.ok(sales);
    }

    @GetMapping("/{id}")
    public ResponseEntity getSaleById(@PathVariable Integer id) {
        return vendaRepository.findById(id)
            .map(venda -> ResponseEntity.ok(new ResponseVenda(venda)))
            .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity getSalesByUser(@PathVariable Integer userId) {
        var sales = vendaRepository.findAll().stream()
            .filter(venda -> venda.getUsuario().getId() == userId)
            .map(ResponseVenda::new)
            .toList();

        return ResponseEntity.ok(sales);
    }

    @PostMapping("/checkout")
    @Transactional
    public ResponseEntity createCheckout(@RequestBody @Validated RequestVendaCheckout data) {
        if (data.usuario_id() == null || data.itens() == null || data.itens().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        User user = userRepository.findById(data.usuario_id())
            .orElseThrow(() -> new ResponseStatusException(NOT_FOUND, "Usuario nao encontrado"));

        List<ResponseVenda> createdSales = new ArrayList<>();
        double total = 0D;

        for (RequestVendaItem item : data.itens()) {
            if (item == null || item.produto_id() == null || item.quantidade() == null || item.quantidade() <= 0) {
                return ResponseEntity.badRequest().build();
            }

            Product product = productRepository.findById(item.produto_id())
                .orElseThrow(() -> new ResponseStatusException(NOT_FOUND, "Produto nao encontrado: " + item.produto_id()));

            if (product.getStock() < item.quantidade()) {
                throw new ResponseStatusException(BAD_REQUEST, "Estoque insuficiente para o produto: " + item.produto_id());
            }

            product.setStock(product.getStock() - item.quantidade());
            productRepository.save(product);

            double unitPrice = product.getPrice() != null ? product.getPrice() : 0D;

            for (int i = 0; i < item.quantidade(); i++) {
                Venda venda = new Venda();
                venda.setUsuario(user);
                venda.setProduto(product);
                venda.setValor(unitPrice);

                vendaRepository.save(venda);

                createdSales.add(new ResponseVenda(venda));
                total += unitPrice;
            }
        }

        return ResponseEntity.ok(new ResponseVendaCheckout(createdSales, total));
    }
}