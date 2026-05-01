package com.ecommerce.ecommerce.domain.venda.entity;

import com.ecommerce.ecommerce.domain.product.entity.Product;
import com.ecommerce.ecommerce.domain.user.entity.User;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "vendas")
@EqualsAndHashCode(of = "id")
@NoArgsConstructor
public class Venda {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "usuario_id", nullable = false)
    private User usuario;

    @ManyToOne(optional = false)
    @JoinColumn(name = "produto_id", nullable = false)
    private Product produto;

    @Column(nullable = false)
    private Double valor;

    @Column(name = "dt_efetuado", nullable = false, updatable = false)
    private LocalDateTime dtEfetuado;

    @PrePersist
    protected void onCreate() {
        this.dtEfetuado = LocalDateTime.now();
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public User getUsuario() {
        return usuario;
    }

    public void setUsuario(User usuario) {
        this.usuario = usuario;
    }

    public Product getProduto() {
        return produto;
    }

    public void setProduto(Product produto) {
        this.produto = produto;
    }

    public Double getValor() {
        return valor;
    }

    public void setValor(Double valor) {
        this.valor = valor;
    }

    public LocalDateTime getDtEfetuado() {
        return dtEfetuado;
    }

    public void setDtEfetuado(LocalDateTime dtEfetuado) {
        this.dtEfetuado = dtEfetuado;
    }
}