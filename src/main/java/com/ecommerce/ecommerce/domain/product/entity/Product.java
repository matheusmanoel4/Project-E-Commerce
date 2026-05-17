package com.ecommerce.ecommerce.domain.product.entity;
import com.ecommerce.ecommerce.domain.product.dto.RequestProduct;
import com.ecommerce.ecommerce.domain.store.entity.Store;
import com.ecommerce.ecommerce.domain.user.dto.RegisterDTO;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.NoResultException;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;

@Entity
@Table(name = "products")
@EqualsAndHashCode(of = "id")
@Getter
@Setter
@NoArgsConstructor

public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String name;
    private String description;
    @Column(name = "image", columnDefinition = "bytea")
    private byte[] image;
    @Column(name = "imagecontenttype")
    private String imageContentType;
    private Double price;
    @Column(name = "category_id")
    private int categoryId;
    private int stock;
    @Column(name = "created_at", updatable = false)
    private LocalDateTime created_at;

    @ManyToOne(fetch = FetchType.LAZY, optional = true)
    @JoinColumn(name = "store_id", nullable = true)
    private Store store;

    public Product(RequestProduct data){
        this.name = data.name();
        this.description = data.description();
        this.price = data.price();
        this.categoryId = data.category_id();
        this.stock = data.stock();
        this.created_at = LocalDateTime.now();
        this.image = null;
        this.imageContentType = null;

    }
        public void updateFromRequest(RequestProduct requestProduct) {
        if (requestProduct.name() != null) {
            this.name = requestProduct.name();
        }
        if (requestProduct.description() != null) {
            this.description = requestProduct.description();
        }
        if (requestProduct.price() != null) {
            this.price = requestProduct.price();
        }
        if (requestProduct.category_id() != 0) {
            this.categoryId = requestProduct.category_id();
        }
        if (requestProduct.stock() != 0) {
            this.stock = requestProduct.stock();
        }

    }
}